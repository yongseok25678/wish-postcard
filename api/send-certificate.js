// WISH-POSTCARD UNIVERSALEON v83 — Certificate Email Sender with Content-Aware Idempotency & FROM/TO
import { createHash } from 'node:crypto';
const DEDUP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const recentCertSends = new Map();
const inFlightCertSends = new Set();

function buildDedupKey(email, seqNo, orderId, contentSig = '') {
  const e = String(email || '').trim().toLowerCase();
  const s = String(seqNo || '#001').trim().toUpperCase();
  const o = String(orderId || '').trim();
  const base = o ? `${e}|${s}|${o}` : `${e}|${s}`;
  if (!contentSig) return base;
  const h = createHash('sha256').update(contentSig).digest('hex').slice(0, 16);
  return `${base}|${h}`;
}

function pruneExpired(now = Date.now()) {
  for (const [k, v] of recentCertSends.entries()) {
    if (now - v.ts > DEDUP_TTL_MS) recentCertSends.delete(k);
  }
}

async function checkSupabaseAlreadySent(key) {
  const url = process.env.SUPABASE_URL;
  const srk = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !srk) return false;
  try {
    const since = new Date(Date.now() - DEDUP_TTL_MS).toISOString();
    const qs = `action=eq.certificate_email_sent&target=eq.${encodeURIComponent(key)}&created_at=gte.${encodeURIComponent(since)}&select=id&limit=1`;
    const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/admin_audit_log?${qs}`, {
      headers: { apikey: srk, Authorization: `Bearer ${srk}` }
    });
    if (!r.ok) return false;
    const rows = await r.json().catch(() => []);
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return false;
  }
}

async function logSupabaseCertSent(email, key, resendId) {
  const url = process.env.SUPABASE_URL;
  const srk = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !srk) return;
  try {
    await fetch(`${url.replace(/\/$/, '')}/rest/v1/admin_audit_log`, {
      method: 'POST',
      headers: {
        apikey: srk,
        Authorization: `Bearer ${srk}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        actor_email: String(email || '').trim().toLowerCase(),
        action: 'certificate_email_sent',
        target: key,
        details: { resend_id: resendId || null }
      })
    });
  } catch {
    // Non-blocking audit log write
  }
}


export function getPlanetColor(destName = '') {
  const s = String(destName || '').toLowerCase();
  if (/달|moon|luna/.test(s)) return { light: '#cbd5e1', dark: '#334155', name: 'Moon' };
  if (/화성|mars/.test(s)) return { light: '#f87171', dark: '#b91c1c', name: 'Mars' };
  if (/금성|venus/.test(s)) return { light: '#fbbf24', dark: '#b45309', name: 'Venus' };
  if (/토성|saturn/.test(s)) return { light: '#fcd34d', dark: '#92400e', name: 'Saturn' };
  if (/목성|jupiter/.test(s)) return { light: '#fdba74', dark: '#9a3412', name: 'Jupiter' };
  if (/수성|mercury/.test(s)) return { light: '#e2e8f0', dark: '#475569', name: 'Mercury' };
  if (/천왕성|uranus/.test(s)) return { light: '#67e8f9', dark: '#0e7490', name: 'Uranus' };
  if (/해왕성|neptune/.test(s)) return { light: '#60a5fa', dark: '#1d4ed8', name: 'Neptune' };
  if (/명왕성|pluto/.test(s)) return { light: '#c4b5fd', dark: '#6d28d9', name: 'Pluto' };
  return { light: '#34d399', dark: '#047857', name: 'Earth' };
}

export function __resetCertDedupForTest() {
  recentCertSends.clear();
  inFlightCertSends.clear();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body' });
    }
  }

  const { email, seqNo, orderId, title, destination, arrivedAt, pngBase64, pngBackBase64, combinedBase64, message, sender, recipient, relation, lang } = body;
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ error: 'Valid email address is required' });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CERTIFICATE_FROM_EMAIL;
  if (!resendKey || !fromEmail) {
    return res.status(200).json({
      sent: false,
      configured: false,
      message: '이메일 발송 환경 변수(RESEND_API_KEY, CERTIFICATE_FROM_EMAIL)가 아직 설정되지 않았습니다. 인증 카드는 기기에 직접 다운로드할 수 있습니다.'
    });
  }

  const safeSeq = String(seqNo || '#001').slice(0, 24);
  const contentSig = [title, destination, arrivedAt, message, sender, recipient, relation].map(v => String(v || '').trim()).join('|');
  const dedupKey = buildDedupKey(normalizedEmail, safeSeq, orderId, contentSig);
  const now = Date.now();
  pruneExpired(now);

  // 1. In-flight or recent memory cache check
  if (inFlightCertSends.has(dedupKey)) {
    return res.status(200).json({
      sent: true,
      alreadySent: true,
      deduplicated: true,
      configured: true,
      message: '이미 발송 요청이 처리 중입니다 (중복 발송 방지).'
    });
  }
  const prev = recentCertSends.get(dedupKey);
  if (prev && now - prev.ts <= DEDUP_TTL_MS) {
    return res.status(200).json({
      sent: true,
      alreadySent: true,
      deduplicated: true,
      configured: true,
      id: prev.id || null,
      message: '이미 발송된 인증 카드입니다 (중복 발송 방지).'
    });
  }

  // 2. Cross-instance Supabase check (optional, fail-open)
  inFlightCertSends.add(dedupKey);
  try {
    const dbSeen = await checkSupabaseAlreadySent(dedupKey);
    if (dbSeen) {
      recentCertSends.set(dedupKey, { ts: Date.now(), id: null });
      return res.status(200).json({
        sent: true,
        alreadySent: true,
        deduplicated: true,
        configured: true,
        message: '이미 발송된 인증 카드입니다 (중복 발송 방지).'
      });
    }

    const safeTitle = String(title || '나의 소망 엽서').slice(0, 120);
    const safeDest = String(destination || '달 · 고요의 바다 기지').slice(0, 120);
    const planetCol = getPlanetColor(safeDest);
    const safeDate = String(arrivedAt || new Date().toISOString().slice(0, 10)).slice(0, 32);

    const EMAIL_I18N = {
      ko: { subj: '소망 도착 인증 카드', h2: '소망이 안전히 도착하여 보관되었습니다', seq: '순번호', title: '제목', dest: '목적지', date: '도착일', msg: '소망 내용', footer: '안전히 도착 · 영원히 보관 · 개인 금고는 본인 및 승인된 관리자만 열람 가능합니다.' },
      en: { subj: 'Wish Arrival Certificate', h2: 'Your wish has arrived safely and is stored forever', seq: 'Serial No.', title: 'Title', dest: 'Destination', date: 'Arrival Date', msg: 'Wish Message', footer: 'Arrived safely · Preserved forever · Private personal vault.' },
      ja: { subj: '願い到着認証カード', h2: 'あなたの願いは安全に到着し、永久に保管されました', seq: '番号', title: 'タイトル', dest: '目的地', date: '到着日', msg: '願いの内容', footer: '安全に到着・永遠に保管・個人金庫' },
      zh: { subj: '心愿到达认证卡', h2: '您的心愿已安全到达并永久保存', seq: '编号', title: '标题', dest: '目的地', date: '到达日期', msg: '心愿内容', footer: '安全到达 · 永久保存 · 个人金库' },
      fr: { subj: 'Certificat d’arrivée de vœu', h2: 'Votre vœu est bien arrivé et conservé pour toujours', seq: 'N°', title: 'Titre', dest: 'Destination', date: 'Date', msg: 'Vœu', footer: 'Arrivé en sécurité · Coffre personnel privé' },
      de: { subj: 'Wunsch-Ankunftszertifikat', h2: 'Ihr Wunsch ist sicher angekommen und dauerhaft gespeichert', seq: 'Nr.', title: 'Titel', dest: 'Ziel', date: 'Ankunftsdatum', msg: 'Wunschtext', footer: 'Sicher angekommen · Privater Tresor' },
      es: { subj: 'Certificado de llegada de deseo', h2: 'Tu deseo ha llegado a salvo y está guardado para siempre', seq: 'N.º', title: 'Título', dest: 'Destino', date: 'Fecha', msg: 'Mensaje', footer: 'Llegó a salvo · Bóveda personal privada' },
      pt: { subj: 'Certificado de chegada de desejo', h2: 'Seu desejo chegou com segurança e está guardado para sempre', seq: 'Nº', title: 'Título', dest: 'Destino', date: 'Data', msg: 'Mensagem', footer: 'Chegou com segurança · Cofre pessoal privado' },
      it: { subj: 'Certificato di arrivo del desiderio', h2: 'Il tuo desiderio è arrivato sano e salvo ed è custodito per sempre', seq: 'N.', title: 'Titolo', dest: 'Destinazione', date: 'Data', msg: 'Desiderio', footer: 'Arrivato al sicuro · Caveau personale privato' },
      ru: { subj: 'Сертификат доставки желания', h2: 'Ваше желание успешно доставлено и сохранено навсегда', seq: '№', title: 'Название', dest: 'Пункт назначения', date: 'Дата', msg: 'Текст желания', footer: 'Доставлено безопасно · Личный сейф' },
      ar: { subj: 'شهادة وصول الأمنية', h2: 'وصلت أمنيتك بأمان وحُفظت إلى الأبد', seq: 'الرقم', title: 'العنوان', dest: 'الوجهة', date: 'تاريخ الوصول', msg: 'نص الأمنية', footer: 'وصلت بأمان · خزنة شخصية خاصة' },
      vi: { subj: 'Chứng nhận điều ước đã đến', h2: 'Điều ước của bạn đã đến an toàn và được lưu giữ mãi mãi', seq: 'Số', title: 'Tiêu đề', dest: 'Điểm đến', date: 'Ngày đến', msg: 'Nội dung', footer: 'Đến an toàn · Kho cá nhân riêng tư' },
      th: { subj: 'บัตรรับรองคำอธิษฐานถึงที่หมาย', h2: 'คำอธิษฐานของคุณเดินทางถึงอย่างปลอดภัยและถูกเก็บรักษาไว้ตลอดไป', seq: 'หมายเลข', title: 'หัวข้อ', dest: 'จุดหมาย', date: 'วันที่ถึง', msg: 'ข้อความคำอธิษฐาน', footer: 'ถึงอย่างปลอดภัย · ตู้นิรภัยส่วนตัว' },
      id: { subj: 'Sertifikat Kedatangan Harapan', h2: 'Harapan Anda telah tiba dengan aman dan tersimpan selamanya', seq: 'No.', title: 'Judul', dest: 'Tujuan', date: 'Tanggal Tiba', msg: 'Isi Harapan', footer: 'Tiba dengan aman · Brankas pribadi' },
      hi: { subj: 'इच्छा आगमन प्रमाणपत्र', h2: 'आपकी इच्छा सुरक्षित रूप से पहुँचकर सदा के लिए सुरक्षित है', seq: 'क्रमांक', title: 'शीर्षक', dest: 'गंतव्य', date: 'आगमन तिथि', msg: 'इच्छा संदेश', footer: 'सुरक्षित रूप से पहुँचा · निजी वॉल्ट' },
      tr: { subj: 'Dilek Varış Sertifikası', h2: 'Dileğiniz güvenle ulaştı ve sonsuza dek saklandı', seq: 'No', title: 'Başlık', dest: 'Hedef', date: 'Varış Tarihi', msg: 'Dilek Metni', footer: 'Güvenle ulaştı · Özel kişisel kasa' }
    };
    const langBase = String(lang || 'ko').toLowerCase().split('-')[0];
    const tr = EMAIL_I18N[langBase] || EMAIL_I18N.en;
    const safeMsg = String(message || '').replace(/[<>]/g, '').slice(0, 1200);
    const safeSender = String(sender || '').replace(/[<>]/g, '').trim().slice(0, 60);
    const safeRecipient = String(recipient || '').replace(/[<>]/g, '').trim().slice(0, 60);
    const safeRelation = String(relation || '').replace(/[<>]/g, '').trim().slice(0, 40);
    const payload = {
      from: fromEmail,
      to: [normalizedEmail],
      subject: `[WISH-POSTCARD] ${tr.subj} ${safeSeq} · ${safeTitle}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; background:#090d1e; color:#fef3c7; padding:28px; border-radius:16px; max-width:520px; margin:0 auto; border:1px solid #f59e0b55;">
          <div style="font-size:11px; letter-spacing:2px; color:#fbbf24; font-weight:700;">WISH-POSTCARD UNIVERSALEON</div>
          <h2 style="margin:8px 0 14px; font-size:20px; color:#fffbeb;">${tr.h2}</h2>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>${tr.seq}:</strong> ${safeSeq}</p>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>${tr.title}:</strong> ${safeTitle}</p>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>${tr.dest}:</strong> <span style="color:${planetCol.light};font-weight:700;">${safeDest}</span></p>
          <p style="font-size:13px; color:#e2e8f0; margin:4px 0;"><strong>${tr.date}:</strong> ${safeDate}</p>
          ${safeSender ? `<p style="font-size:13px; color:#fde68a; margin:4px 0;"><strong>FROM:</strong> ${safeSender}</p>` : ''}
          ${safeRecipient ? `<p style="font-size:13px; color:#fde68a; margin:4px 0;"><strong>TO:</strong> ${safeRecipient}${safeRelation ? ` (${safeRelation})` : ''}</p>` : ''}
          ${safeMsg ? `<div style="margin-top:14px; padding:12px 14px; border-radius:10px; background:#0f172a; border:1px solid #fbbf2444; font-size:13px; color:#fffbeb; white-space:pre-wrap; line-height:1.55;"><strong>${tr.msg}:</strong><br/>${safeMsg}</div>` : ''}
          <p style="margin-top:18px; font-size:11px; color:#94a3b8;">${tr.footer}</p>
        </div>`
    };

    const seqSlug = safeSeq.replace(/[^a-zA-Z0-9_-]/g, '') || 'card';
    const attachments = [];
    const parseImg = (v) => {
      if (typeof v !== 'string') return null;
      const m = v.match(/^data:image\/(jpeg|jpg|png|webp);base64,/i);
      const ext = m ? (m[1].toLowerCase() === 'png' ? 'png' : (m[1].toLowerCase() === 'webp' ? 'webp' : 'jpg')) : 'png';
      const contentType = ext === 'jpg' ? 'image/jpeg' : (ext === 'webp' ? 'image/webp' : 'image/png');
      const raw = v.replace(/^data:image\/(jpeg|jpg|png|webp);base64,/i, '').replace(/\s+/g, '');
      return raw.length > 256 ? { content: raw, ext, contentType } : null;
    };
    const combinedImg = parseImg(combinedBase64);
    const frontImg = parseImg(pngBase64);
    const backImg = parseImg(pngBackBase64);
    if (combinedImg) {
      attachments.push({
        filename: `wish-certificate-${seqSlug}-front-and-back.${combinedImg.ext}`,
        content: combinedImg.content,
        content_type: combinedImg.contentType
      });
    }
    if (frontImg) {
      attachments.push({
        filename: `wish-certificate-${seqSlug}-front.${frontImg.ext}`,
        content: frontImg.content,
        content_type: frontImg.contentType
      });
    }
    if (backImg) {
      attachments.push({
        filename: `wish-certificate-${seqSlug}-back.${backImg.ext}`,
        content: backImg.content,
        content_type: backImg.contentType
      });
    }
    if (attachments.length > 0) {
      payload.attachments = attachments;
    }
    // Include clear attachment status line in email HTML body
    if (combinedImg || (frontImg && backImg)) {
      const label = combinedImg
        ? `24K Gold Card: Combined Front+Back Sheet (wish-certificate-${seqSlug}-front-and-back.${combinedImg.ext}) attached.`
        : `24K Gold Card: Front &amp; Back attached.`;
      payload.html = payload.html.replace(
        `<p style="margin-top:18px; font-size:11px; color:#94a3b8;">${tr.footer}</p>`,
        `<p style="margin-top:14px; font-size:11.5px; color:#fde68a;">${label}</p>
          <p style="margin-top:10px; font-size:11px; color:#94a3b8;">${tr.footer}</p>`
      );
    }

    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'wpu-v83-' + createHash('sha256').update(dedupKey).digest('hex').slice(0, 40)
      },
      body: JSON.stringify(payload)
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      console.error('Resend API error:', resp.status, data);
      return res.status(502).json({
        sent: false,
        configured: true,
        providerStatus: resp.status,
        error: data.message || `Email provider rejected request (HTTP ${resp.status})`
      });
    }

    recentCertSends.set(dedupKey, { ts: Date.now(), id: data.id || null });
    await logSupabaseCertSent(normalizedEmail, dedupKey, data.id || null);

    return res.status(200).json({
      sent: true,
      alreadySent: false,
      deduplicated: false,
      configured: true,
      id: data.id || null
    });
  } catch (err) {
    console.error('send-certificate error:', err);
    return res.status(500).json({ sent: false, configured: true, error: 'Server error' });
  } finally {
    inFlightCertSends.delete(dedupKey);
  }
}
