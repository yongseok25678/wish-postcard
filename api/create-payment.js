<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WISH-POSTCARD UNIVERSALEON — Cosmic Wish Postcard & Multi-Day Galaxy Voyage</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=Gowun+Batang:wght@400;700&family=Nanum+Pen+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <style>
        body {
            font-family: 'Plus Jakarta Sans', 'Gowun Batang', sans-serif;
            margin: 0;
            padding: 0;
            overflow-x: hidden;
            user-select: none;
            background-color: #090c18;
            background-image:
                radial-gradient(circle at 20% 20%, rgba(129, 140, 248, 0.22) 0%, transparent 45%),
                radial-gradient(circle at 82% 28%, rgba(251, 191, 36, 0.16) 0%, transparent 42%),
                radial-gradient(circle at 50% 75%, rgba(244, 114, 182, 0.12) 0%, transparent 50%),
                linear-gradient(160deg, #0b1023 0%, #16102b 52%, #080a14 100%);
            min-height: 100vh;
            color: #f5ebe0;
        }

        .font-display { font-family: 'Cinzel', 'Gowun Batang', serif; }
        .font-serif-editorial { font-family: 'Cormorant Garamond', 'Gowun Batang', serif; }
        .font-script { font-family: 'Nanum Pen Script', 'Cormorant Garamond', cursive; font-size: 1.35rem; }

        .paper-texture {
            background-image: radial-gradient(rgba(0,0,0,0.04) 1px, transparent 0);
            background-size: 16px 16px;
        }

        .perspective-container { perspective: 1400px; }

        .hero-postcard-card {
            width: 340px;
            height: 224px;
            border-radius: 18px;
            background: linear-gradient(135deg, rgba(30, 27, 75, 0.95) 0%, rgba(88, 28, 135, 0.85) 55%, rgba(146, 64, 14, 0.85) 100%);
            border: 1.5px solid rgba(253, 224, 71, 0.45);
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7), 0 0 36px rgba(251, 191, 36, 0.2);
            position: relative;
            overflow: hidden;
            transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
        }

        @media (min-width: 640px) {
            .hero-postcard-card { width: 430px; height: 274px; }
        }

        .hero-postcard-card:hover {
            transform: translateY(-6px) scale(1.02);
            box-shadow: 0 28px 70px rgba(0, 0, 0, 0.8), 0 0 48px rgba(251, 191, 36, 0.35);
        }

        .envelope-wrapper {
            position: relative;
            width: 340px;
            height: 225px;
            transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease;
            transform-style: preserve-3d;
        }

        @media (min-width: 640px) {
            .envelope-wrapper { width: 430px; height: 280px; }
        }

        .envelope-back {
            position: absolute;
            inset: 0;
            background: linear-gradient(145deg, #d7bfa5, #c3a688);
            border-radius: 12px;
            box-shadow: 0 22px 45px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(101, 67, 33, 0.25);
            z-index: 1;
        }

        .envelope-inner-card {
            position: absolute;
            left: 7%;
            right: 7%;
            bottom: 8%;
            height: 82%;
            background: #fdfbf7;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 2;
            transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 16px;
            border: 1px solid #e6dccf;
        }

        .envelope-wrapper.open .envelope-inner-card { transform: translateY(-62%) scale(1.03); }

        .envelope-front {
            position: absolute;
            inset: 0;
            z-index: 3;
            pointer-events: none;
            border-radius: 12px;
            overflow: hidden;
        }

        .envelope-front::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, #e5cfb8 0%, #d2b496 50%, #c19f7d 100%);
            clip-path: polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%);
        }

        .envelope-front::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, #caa988 0%, #dfc6ab 100%);
            clip-path: polygon(0 100%, 50% 48%, 100% 100%);
        }

        .envelope-flap {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 58%;
            background: linear-gradient(180deg, #e8d3bc 0%, #cfa985 100%);
            clip-path: polygon(0 0, 100% 0, 50% 100%);
            transform-origin: top center;
            transition: transform 0.75s cubic-bezier(0.4, 0, 0.2, 1), z-index 0.3s;
            z-index: 4;
            border-top-left-radius: 12px;
            border-top-right-radius: 12px;
        }

        .envelope-wrapper.open .envelope-flap {
            transform: rotateX(180deg);
            z-index: 1;
        }

        .wax-seal {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 68px;
            height: 68px;
            transform: translate(-50%, -45%) scale(0);
            border-radius: 50%;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 14px rgba(0,0,0,0.45), inset 0 3px 6px rgba(255,255,255,0.35);
            transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease;
            cursor: pointer;
        }

        .wax-seal.stamped { transform: translate(-50%, -45%) scale(1); }

        .wax-seal-inner {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: 2px dashed rgba(255, 255, 255, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(255, 255, 255, 0.9);
            font-size: 1.25rem;
        }

        .postcard-scene {
            width: 100%;
            max-width: 620px;
            height: 410px;
            perspective: 1600px;
        }

        @media (max-width: 640px) {
            .postcard-scene { height: 470px; }
        }

        .postcard-card {
            width: 100%;
            height: 100%;
            position: relative;
            transition: transform 0.85s cubic-bezier(0.25, 1, 0.5, 1);
            transform-style: preserve-3d;
        }

        .postcard-card.is-flipped { transform: rotateY(180deg); }

        .postcard-face {
            position: absolute;
            inset: 0;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
            border-radius: 16px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
            overflow: hidden;
        }

        .postcard-front { transform: rotateY(180deg); }

        @keyframes floatGentle {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-7px); }
        }
        .animate-float { animation: floatGentle 3.8s ease-in-out infinite; }

        /* ===== 시네마틱 쇼케이스 & 최근 발송자 실시간 전광판 (5-Act Cosmic Hero) ===== */
        #hp-star-bg {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 0;
            opacity: 0.72;
        }

        /* Ensure footer links are never covered by floating action buttons */
        footer.hp-site-footer {
            padding-bottom: 84px !important;
        }
        @media (max-width: 768px) {
            footer.hp-site-footer {
                padding-bottom: 128px !important;
            }
        }

        #hp-hero-showcase {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background:
                radial-gradient(ellipse at 25% 22%, rgba(99, 102, 241, 0.28) 0%, transparent 52%),
                radial-gradient(ellipse at 80% 78%, rgba(217, 119, 6, 0.18) 0%, transparent 48%),
                radial-gradient(circle at 50% 45%, #1d1940 0%, #090817 65%, #04040c 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 76px 22px 24px;
            color: #fff;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans KR", sans-serif;
            transition: opacity 0.45s ease, visibility 0.45s ease;
            overflow-y: auto;
            overflow-x: hidden;
        }
        #hp-hero-showcase.hidden {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
        }

        .hp-top-bar {
            position: fixed;
            top: 14px;
            left: 50%;
            transform: translateX(-50%);
            width: min(94vw, 1160px);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            z-index: 15;
        }

        .hp-ticker-wrap {
            flex: 1;
            min-width: 0;
            background: rgba(15, 14, 34, 0.72);
            border: 1px solid rgba(255, 215, 110, 0.30);
            border-radius: 999px;
            padding: 8px 16px;
            display: flex;
            align-items: center;
            gap: 12px;
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
            overflow: hidden;
        }
        .hp-ticker-label {
            flex-shrink: 0;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.04em;
            color: #ffd966;
            background: rgba(255, 217, 102, 0.14);
            border: 1px solid rgba(255, 217, 102, 0.25);
            padding: 4px 10px;
            border-radius: 999px;
        }
        .hp-ticker-viewport {
            position: relative;
            flex: 1;
            height: 22px;
            overflow: hidden;
        }
        .hp-ticker-item {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            font-size: 12.5px;
            color: #f3f1ff;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            opacity: 0;
            transform: translateY(14px);
            transition: opacity 0.45s ease, transform 0.45s ease;
        }
        .hp-ticker-item.active {
            opacity: 1;
            transform: translateY(0);
        }
        .hp-ticker-item strong {
            color: #ffe28a;
            margin-right: 5px;
        }

        #hp-hero-lang-select {
            flex-shrink: 0;
            padding: 8px 14px;
            border-radius: 999px;
            background: rgba(22, 20, 44, 0.9);
            border: 1px solid rgba(255, 215, 110, 0.45);
            color: #ffe9b3;
            font-size: 12px;
            font-weight: 700;
            cursor: pointer;
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32);
        }

        /* Side-by-side desktop hero grid */
        .hp-showcase-layout {
            display: grid;
            grid-template-columns: minmax(0, 1.38fr) minmax(320px, 0.92fr);
            align-items: center;
            gap: 28px;
            width: min(94vw, 1160px);
            margin: auto 0;
            position: relative;
            z-index: 5;
        }

        /* Left / Main Visual Stage */
        .hp-visual-col {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            min-width: 0;
        }

        .hp-stage-frame {
            position: relative;
            width: 100%;
            height: clamp(320px, 46vh, 430px);
            border-radius: 26px;
            background:
                radial-gradient(circle at 50% 45%, rgba(67, 56, 202, 0.28) 0%, rgba(12, 10, 30, 0.92) 68%, rgba(5, 5, 15, 0.98) 100%);
            border: 1px solid rgba(255, 224, 150, 0.26);
            box-shadow:
                0 28px 80px rgba(0, 0, 0, 0.65),
                inset 0 1px 0 rgba(255, 255, 255, 0.14),
                0 0 60px rgba(99, 102, 241, 0.16);
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .hp-stage-canvas {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        }

        .hp-nebula-glow {
            position: absolute;
            width: 340px;
            height: 340px;
            border-radius: 50%;
            filter: blur(60px);
            opacity: 0.42;
            pointer-events: none;
            z-index: 1;
            transition: background 1.2s ease, transform 1.8s ease, opacity 0.8s ease;
        }
        .hp-nebula-a {
            top: -110px;
            left: -70px;
            background: radial-gradient(circle, rgba(139, 92, 246, 0.65), transparent 70%);
        }
        .hp-nebula-b {
            bottom: -120px;
            right: -60px;
            background: radial-gradient(circle, rgba(245, 158, 11, 0.45), transparent 70%);
        }
        .hp-stage-frame.mode-voyage .hp-nebula-a {
            background: radial-gradient(circle, rgba(56, 189, 248, 0.7), transparent 70%);
            transform: translate(35px, 28px) scale(1.18);
        }
        .hp-stage-frame.mode-arrival .hp-nebula-b {
            background: radial-gradient(circle, rgba(253, 224, 71, 0.68), transparent 70%);
            opacity: 0.62;
            transform: translate(-40px, -25px) scale(1.25);
        }

        /* Subtle act label pill inside stage top-left */
        .hp-stage-act-pill {
            position: absolute;
            top: 14px;
            left: 16px;
            z-index: 10;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 12px;
            border-radius: 999px;
            background: rgba(12, 11, 28, 0.72);
            border: 1px solid rgba(255, 220, 128, 0.35);
            backdrop-filter: blur(8px);
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.06em;
            color: #ffe28a;
        }
        .hp-stage-act-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #ffd447;
            box-shadow: 0 0 10px rgba(255, 212, 71, 0.9);
            animation: hpPulseDot 1.6s ease-in-out infinite;
        }
        @keyframes hpPulseDot {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.35); opacity: 0.6; }
        }

        .hp-stage {
            position: relative;
            z-index: 4;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            perspective: 1100px;
        }

        /* Act 1 & 2: Glowing Postcard & Sealing Envelope */
        .hp-envelope {
            position: relative;
            width: min(330px, 82%);
            height: 204px;
            background: linear-gradient(148deg, #fffbf2 0%, #f7ebd2 55%, #ebd6ae 100%);
            border-radius: 14px;
            border: 1px solid rgba(212, 162, 76, 0.55);
            box-shadow:
                0 24px 65px rgba(0, 0, 0, 0.6),
                0 0 38px rgba(255, 214, 102, 0.25);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #3a2d1a;
            padding: 20px 22px;
            box-sizing: border-box;
            transform-origin: center;
            transition: opacity 0.45s ease, transform 0.65s cubic-bezier(.22, 1, .36, 1), box-shadow 0.5s ease;
            z-index: 5;
        }
        .hp-envelope::before {
            content: '';
            position: absolute;
            inset: 8px;
            border: 1px dashed rgba(154, 114, 51, 0.32);
            border-radius: 9px;
            pointer-events: none;
        }
        .hp-envelope.hidden-stage {
            opacity: 0;
            transform: scale(0.75) translateY(24px);
            pointer-events: none;
        }
        .hp-envelope.writing-glow {
            box-shadow:
                0 24px 65px rgba(0, 0, 0, 0.6),
                0 0 46px rgba(255, 215, 115, 0.42);
        }

        .hp-card-header {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
            padding: 0 4px;
        }
        .hp-card-title {
            font-size: 9.5px;
            letter-spacing: 0.14em;
            color: #8b6836;
            font-weight: 800;
        }
        .hp-card-stamp {
            width: 30px;
            height: 36px;
            border-radius: 4px;
            background: linear-gradient(135deg, #312e81, #5b21b6);
            border: 1.5px dashed #fbbf24;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #fde68a;
            box-shadow: 0 2px 6px rgba(0,0,0,0.22);
        }

        .hp-wish-writing {
            font-family: Georgia, "Times New Roman", "Noto Serif KR", serif;
            font-size: 16px;
            font-weight: 700;
            line-height: 1.55;
            color: #2b2011;
            text-align: center;
            min-height: 54px;
            width: 100%;
            padding: 4px 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
        }
        .hp-cursor {
            display: inline-block;
            width: 2px;
            height: 17px;
            background: #c87b12;
            vertical-align: middle;
            margin-left: 2px;
            animation: hpBlink 0.68s infinite;
        }
        @keyframes hpBlink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
        .hp-pen-icon {
            display: inline-block;
            margin-left: 4px;
            font-size: 18px;
            animation: hpPenWrite 0.42s ease-in-out infinite alternate;
            transform-origin: bottom left;
        }
        @keyframes hpPenWrite {
            from { transform: translate(0, 1px) rotate(-14deg); }
            to { transform: translate(4px, -4px) rotate(6deg); }
        }

        .hp-card-lines {
            width: 82%;
            margin-top: 8px;
            display: flex;
            flex-direction: column;
            gap: 5px;
            opacity: 0.35;
        }
        .hp-card-lines span {
            display: block;
            height: 1px;
            background: linear-gradient(to right, transparent, #8b6836, transparent);
        }

        .hp-flap {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 112px;
            background: linear-gradient(180deg, #e5cea0 0%, #f0dfc0 100%);
            clip-path: polygon(0 0, 100% 0, 50% 100%);
            transform-origin: top center;
            transform: rotateX(180deg);
            transition: transform 0.72s cubic-bezier(.22, 1, .36, 1);
            pointer-events: none;
            z-index: 6;
            filter: drop-shadow(0 6px 10px rgba(0,0,0,0.22));
            opacity: 0;
        }
        .hp-envelope.sealed .hp-flap {
            opacity: 1;
            transform: rotateX(0deg);
        }

        .hp-wax {
            position: absolute;
            top: 82px;
            left: 50%;
            margin-left: -30px;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: radial-gradient(circle at 32% 28%, #fff1a8 0%, #f5b93b 32%, #c97f10 72%, #8c4f06 100%);
            box-shadow:
                0 8px 22px rgba(0, 0, 0, 0.48),
                0 0 26px rgba(255, 205, 76, 0.65),
                inset 0 2px 7px rgba(255, 255, 255, 0.65);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            color: #4f2a00;
            opacity: 0;
            transform: scale(2.4);
            transition: transform 0.48s cubic-bezier(.22, 1, .36, 1), opacity 0.25s ease;
            pointer-events: none;
            z-index: 7;
        }
        .hp-envelope.stamped .hp-wax {
            opacity: 1;
            transform: scale(1);
        }
        .hp-wax-ring {
            position: absolute;
            top: 82px;
            left: 50%;
            margin-left: -30px;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            border: 2px solid rgba(255, 224, 115, 0.85);
            opacity: 0;
            pointer-events: none;
            z-index: 6;
        }
        .hp-envelope.stamped .hp-wax-ring {
            animation: hpWaxShock 0.9s ease-out forwards;
        }
        @keyframes hpWaxShock {
            0% { opacity: 0.95; transform: scale(0.95); }
            100% { opacity: 0; transform: scale(2.35); }
        }

        .hp-envelope.into-mailbox {
            animation: hpIntoMailbox 0.88s cubic-bezier(.42, 0, .58, 1) forwards;
        }
        @keyframes hpIntoMailbox {
            0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
            45% { transform: translateY(-22px) scale(0.76) rotate(-4deg); opacity: 1; }
            100% { transform: translateY(72px) scale(0.24) rotate(0deg); opacity: 0; }
        }

        /* Act 3: Cosmic Red & Gold Mailbox Rocket Launch */
        .hp-mailbox-rocket {
            position: absolute;
            bottom: 34px;
            width: 102px;
            height: 112px;
            background: linear-gradient(155deg, #f43f5e 0%, #dc2626 35%, #991b1b 82%, #5c0c0c 100%);
            border: 2.5px solid #fde68a;
            border-radius: 52px 52px 16px 16px;
            box-shadow:
                0 16px 38px rgba(0, 0, 0, 0.65),
                0 0 32px rgba(251, 191, 36, 0.42),
                inset 0 4px 12px rgba(255, 255, 255, 0.28);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            padding-top: 20px;
            z-index: 6;
            opacity: 0;
            transform: translateY(58px) scale(0.82);
            transition: opacity 0.45s ease, transform 0.55s cubic-bezier(.22, 1, .36, 1);
            pointer-events: none;
        }
        .hp-mailbox-rocket::before,
        .hp-mailbox-rocket::after {
            content: '';
            position: absolute;
            bottom: 8px;
            width: 22px;
            height: 32px;
            background: linear-gradient(160deg, #fbbf24, #b45309);
            border: 1.5px solid #fef3c7;
        }
        .hp-mailbox-rocket::before {
            left: -18px;
            border-radius: 16px 2px 4px 12px;
            transform: skewY(-18deg);
        }
        .hp-mailbox-rocket::after {
            right: -18px;
            border-radius: 2px 16px 12px 4px;
            transform: skewY(18deg);
        }
        .hp-mailbox-rocket.show {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        .hp-mailbox-slot {
            width: 66px;
            height: 11px;
            border-radius: 999px;
            background: #14110f;
            border: 1.8px solid #fcd34d;
            box-shadow: inset 0 2px 6px rgba(251, 191, 36, 0.35);
            margin-bottom: 8px;
        }
        .hp-mailbox-label {
            font-size: 9px;
            font-weight: 900;
            letter-spacing: 0.14em;
            color: #fef3c7;
        }
        .hp-mailbox-flame {
            position: absolute;
            bottom: -34px;
            width: 34px;
            height: 44px;
            border-radius: 50% 50% 50% 50% / 20% 20% 80% 80%;
            background: linear-gradient(to bottom, #ffffff 0%, #fde047 32%, #f97316 72%, transparent 100%);
            filter: blur(1.5px);
            opacity: 0;
            transform-origin: top center;
        }
        .hp-mailbox-rocket.blastoff .hp-mailbox-flame {
            opacity: 1;
            animation: hpFlameFlicker 0.12s infinite alternate;
        }
        @keyframes hpFlameFlicker {
            from { transform: scaleY(0.9) scaleX(0.92); }
            to { transform: scaleY(1.35) scaleX(1.08); }
        }
        .hp-mailbox-rocket.blastoff {
            animation: hpMailboxBlast 1.45s cubic-bezier(.42, .02, .58, 1) forwards;
        }
        @keyframes hpMailboxBlast {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            14% { transform: translateY(10px) scale(0.97); opacity: 1; }
            24% { transform: translateY(4px) scale(1.02); opacity: 1; }
            100% { transform: translateY(-420px) scale(0.32); opacity: 0; }
        }

        .hp-trail {
            position: absolute;
            bottom: 36px;
            left: 50%;
            margin-left: -10px;
            width: 20px;
            height: 0;
            background: linear-gradient(to top, transparent 0%, rgba(251, 146, 60, 0.7) 25%, #fde047 68%, #ffffff 100%);
            border-radius: 999px;
            filter: blur(3px);
            opacity: 0;
            pointer-events: none;
            z-index: 4;
        }
        .hp-trail.active {
            animation: hpTrail 1.45s ease-out forwards;
        }
        @keyframes hpTrail {
            0% { height: 0; opacity: 0; transform: translateY(0); }
            24% { height: 190px; opacity: 1; transform: translateY(12px); }
            100% { height: 340px; opacity: 0; transform: translateY(-290px); }
        }

        /* Act 4: Deep-Space Voyage Scene */
        .hp-voyage-scene {
            position: absolute;
            inset: 0;
            z-index: 5;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.55s ease;
            overflow: hidden;
        }
        .hp-voyage-scene.active {
            opacity: 1;
        }
        .hp-voyage-ring-planet {
            position: absolute;
            left: 16%;
            top: 24%;
            width: 72px;
            height: 72px;
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%, #fde68a, #b45309 68%, #451a03 100%);
            box-shadow: 0 0 28px rgba(251, 191, 36, 0.35), inset -12px -12px 18px rgba(0,0,0,0.48);
            transform: translateY(0);
        }
        .hp-voyage-ring-planet::after {
            content: '';
            position: absolute;
            left: -24px;
            top: 24px;
            width: 120px;
            height: 24px;
            border-radius: 50%;
            border: 3px solid rgba(253, 230, 138, 0.65);
            border-top-color: rgba(253, 230, 138, 0.18);
            transform: rotate(-18deg);
        }
        .hp-voyage-scene.active .hp-voyage-ring-planet {
            animation: hpPlanetDrift 2.2s ease-out forwards;
        }
        @keyframes hpPlanetDrift {
            from { transform: translate(-24px, 14px) scale(0.86); opacity: 0.7; }
            to { transform: translate(18px, -12px) scale(1.06); opacity: 1; }
        }
        .hp-voyage-dest-orb {
            position: absolute;
            right: 14%;
            top: 22%;
            width: 58px;
            height: 58px;
            border-radius: 50%;
            background: radial-gradient(circle at 32% 32%, #ffffff, #f0abfc 45%, #6366f1 100%);
            box-shadow: 0 0 42px rgba(232, 121, 249, 0.7), 0 0 90px rgba(99, 102, 241, 0.45);
        }
        .hp-voyage-scene.active .hp-voyage-dest-orb {
            animation: hpDestApproach 2.2s ease-in-out forwards;
        }
        @keyframes hpDestApproach {
            from { transform: scale(0.55); opacity: 0.65; }
            to { transform: scale(1.25); opacity: 1; }
        }
        .hp-voyage-comet {
            position: absolute;
            left: 18%;
            bottom: 24%;
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 28px;
            filter: drop-shadow(0 0 18px rgba(255, 226, 120, 0.95));
        }
        .hp-voyage-comet-tail {
            width: 110px;
            height: 4px;
            margin-right: -14px;
            border-radius: 999px;
            background: linear-gradient(to left, #fff8d6, rgba(251, 191, 36, 0.7), transparent);
        }
        .hp-voyage-scene.active .hp-voyage-comet {
            animation: hpCometVoyage 2.1s cubic-bezier(.35, .05, .45, 1) forwards;
        }
        @keyframes hpCometVoyage {
            0% { transform: translate(-40px, 30px) rotate(-18deg) scale(0.8); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translate(310px, -110px) rotate(-18deg) scale(1.05); opacity: 0.15; }
        }
        .hp-voyage-arc {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
        }
        .hp-voyage-arc path {
            stroke-dasharray: 420;
            stroke-dashoffset: 420;
        }
        .hp-voyage-scene.active .hp-voyage-arc path {
            animation: hpArcDraw 2.0s ease-in-out forwards;
        }
        @keyframes hpArcDraw {
            to { stroke-dashoffset: 0; }
        }

        /* Act 5: Arrival & Wish Come True */
        .hp-planet-scene {
            position: absolute;
            inset: 0;
            z-index: 6;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transform: scale(0.82);
            transition: opacity 0.55s ease, transform 0.65s cubic-bezier(.22, 1, .36, 1);
            pointer-events: none;
        }
        .hp-planet-scene.active {
            opacity: 1;
            transform: scale(1);
        }
        .hp-arrival-halo {
            position: relative;
            width: 148px;
            height: 148px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .hp-arrival-ring {
            position: absolute;
            inset: -12px;
            border-radius: 50%;
            border: 1.5px solid rgba(255, 228, 132, 0.55);
            opacity: 0;
        }
        .hp-planet-scene.active .hp-arrival-ring.r1 {
            animation: hpArrivalRing 2.1s ease-out infinite;
        }
        .hp-planet-scene.active .hp-arrival-ring.r2 {
            animation: hpArrivalRing 2.1s ease-out 0.7s infinite;
        }
        @keyframes hpArrivalRing {
            0% { transform: scale(0.78); opacity: 0.85; }
            100% { transform: scale(1.75); opacity: 0; }
        }
        .hp-planet-orb {
            position: relative;
            width: 132px;
            height: 132px;
            border-radius: 50%;
            box-shadow: 0 0 48px rgba(255, 222, 130, 0.55), inset -20px -20px 30px rgba(0,0,0,0.45);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 34px;
            transition: background 0.5s ease, box-shadow 0.5s ease;
        }
        .hp-arrival-spark {
            position: absolute;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: #fff9cc;
            box-shadow: 0 0 24px 8px rgba(255, 220, 100, 0.95);
            animation: hpArriveSpark 1.15s ease-in-out infinite alternate;
        }
        @keyframes hpArriveSpark {
            from { transform: translate(-28px, 24px) scale(0.75); opacity: 0.7; }
            to { transform: translate(0, 0) scale(1.3); opacity: 1; }
        }
        .hp-planet-name {
            margin-top: 18px;
            font-size: 16px;
            font-weight: 800;
            color: #ffe28a;
            letter-spacing: 0.03em;
            text-align: center;
            text-shadow: 0 2px 14px rgba(0,0,0,0.65);
        }
        .hp-wish-arrived-pill {
            margin-top: 8px;
            padding: 5px 14px;
            border-radius: 999px;
            background: rgba(255, 220, 115, 0.16);
            border: 1px solid rgba(255, 220, 115, 0.45);
            color: #fff3c4;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.03em;
        }

        /* 5-Act Interactive Step Pills */
        .hp-act-bar {
            display: grid;
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 6px;
            margin-top: 12px;
        }
        .hp-act-pill {
            appearance: none;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.11);
            border-radius: 12px;
            padding: 7px 6px;
            color: rgba(226, 224, 245, 0.65);
            font-size: 10.5px;
            font-weight: 700;
            cursor: pointer;
            text-align: center;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            transition: all 0.28s ease;
        }
        .hp-act-pill:hover {
            background: rgba(255, 255, 255, 0.1);
            color: #fff;
        }
        .hp-act-pill.active {
            background: linear-gradient(135deg, rgba(255, 212, 71, 0.22), rgba(249, 115, 22, 0.18));
            border-color: rgba(255, 214, 102, 0.65);
            color: #ffe9b3;
            box-shadow: 0 0 18px rgba(255, 210, 90, 0.22);
        }

        #hp-showcase-caption {
            margin-top: 12px;
            font-size: 17px;
            font-weight: 800;
            color: #ffe9b3;
            text-align: center;
            min-height: 26px;
        }
        #hp-showcase-sub {
            margin-top: 3px;
            font-size: 12.5px;
            color: #c5c2e6;
            text-align: center;
            min-height: 18px;
        }

        /* Right Side Glassmorphic Action Panel */
        .hp-cta-col {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
            padding: 28px 26px;
            border-radius: 26px;
            background: linear-gradient(160deg, rgba(31, 27, 64, 0.72) 0%, rgba(15, 13, 34, 0.84) 100%);
            border: 1px solid rgba(255, 224, 150, 0.28);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            box-shadow:
                0 28px 70px rgba(0, 0, 0, 0.52),
                inset 0 1px 0 rgba(255, 255, 255, 0.14);
        }
        .hp-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 12px;
            border-radius: 999px;
            background: rgba(245, 197, 66, 0.16);
            border: 1px solid rgba(245, 197, 66, 0.45);
            color: #ffd966;
            font-size: 12px;
            font-weight: 700;
        }
        .hp-cta-title {
            margin: 0;
            font-size: 29px;
            line-height: 1.24;
            font-weight: 800;
            letter-spacing: -0.02em;
            color: #fffaf0;
        }
        .hp-cta-desc {
            margin: 0;
            font-size: 13.5px;
            line-height: 1.62;
            color: #cbc8ea;
        }
        .hp-feature-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            width: 100%;
        }
        .hp-feature-chip {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 5px 10px;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            color: #e6e3fa;
            font-size: 11px;
            font-weight: 600;
        }
        .hp-cta-actions {
            display: flex;
            flex-direction: column;
            gap: 10px;
            width: 100%;
            margin-top: 4px;
        }
        #hp-start-now-btn {
            width: 100%;
            background: linear-gradient(135deg, #ffd447 0%, #ff9d3b 55%, #ff7b29 100%);
            color: #151022;
            border: none;
            border-radius: 14px;
            padding: 15px 24px;
            font-size: 15.5px;
            font-weight: 900;
            cursor: pointer;
            box-shadow: 0 12px 30px rgba(255, 168, 52, 0.42);
            transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        #hp-start-now-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 16px 36px rgba(255, 168, 52, 0.6);
        }
        .hp-secondary-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            width: 100%;
        }
        .hp-secondary-btn {
            padding: 10px 12px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 224, 150, 0.25);
            color: #fef3c7;
            font-size: 12px;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.18s ease, border-color 0.18s ease;
        }
        .hp-secondary-btn:hover {
            background: rgba(255, 255, 255, 0.15);
            border-color: rgba(255, 224, 150, 0.48);
        }

        /* Floating Controls (kept clear of footer links) */
        #hp-floating-reopen {
            position: fixed;
            right: 16px;
            bottom: 16px;
            z-index: 9990;
            display: none;
            background: linear-gradient(135deg, #ffd447, #ff8a3d);
            color: #141122;
            border: none;
            border-radius: 999px;
            padding: 10px 16px;
            font-size: 12.5px;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 8px 22px rgba(255, 174, 58, 0.35);
        }
        #hp-floating-reopen.visible {
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }

        .hp-floating-left-bar {
            position: fixed;
            left: 16px;
            bottom: 16px;
            z-index: 9989;
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
            max-width: calc(100vw - 190px);
        }

        #hp-global-ad-modal {
            position: fixed;
            inset: 0;
            z-index: 10050;
            background: rgba(5, 6, 18, 0.78);
            backdrop-filter: blur(8px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
        }
        #hp-global-ad-modal.hidden { display: none; }

        @media (max-width: 920px) {
            #hp-hero-showcase {
                justify-content: flex-start;
                padding: 84px 16px 28px;
            }
            .hp-showcase-layout {
                grid-template-columns: 1fr;
                gap: 18px;
            }
            .hp-stage-frame {
                height: 300px;
            }
            .hp-cta-col {
                align-items: center;
                text-align: center;
                padding: 22px 18px;
            }
            .hp-feature-chips {
                justify-content: center;
            }
            .hp-cta-title {
                font-size: 23px;
            }
            .hp-act-pill {
                font-size: 9.5px;
                padding: 6px 3px;
            }
        }
        @media (max-width: 640px) {
            .hp-top-bar {
                flex-wrap: wrap;
                top: 10px;
            }
            #hp-hero-showcase {
                padding-top: 96px;
            }
            .hp-floating-left-bar {
                left: 12px;
                right: 12px;
                bottom: 62px;
                max-width: none;
                justify-content: center;
            }
            #hp-floating-reopen {
                right: 12px;
                bottom: 12px;
            }
        }
    </style>
</head>
<body class="flex flex-col justify-between min-h-screen">

    <!-- Header -->
    <header class="w-full px-3 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-amber-100/10 bg-black/35 backdrop-blur-md z-30">
        <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-indigo-700/90 border border-amber-200/40 flex items-center justify-center shadow-lg">
                <i class="fa-solid fa-star-and-crescent text-amber-200 text-sm sm:text-base"></i>
            </div>
            <div>
                <h1 class="text-sm sm:text-xl font-bold tracking-wider text-amber-50 font-display">WISH-POSTCARD UNIVERSALEON</h1>
                <p id="headerSubtitle" class="text-[11px] sm:text-xs text-amber-200/75 hidden md:block">3 free Moon launches for newcomers · Paid ($5.00+ min) from the 4th launch onward</p>
            </div>
        </div>

        <div class="flex items-center gap-2">
            <span id="moonQuotaBadge" class="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/35 text-emerald-200 text-[11px] font-mono">
                3 Free Moon Left (3/3)
            </span>

            <select id="hp-lang-select" onchange="setLanguage(this.value)"
                class="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-stone-800/90 hover:bg-stone-700 border border-amber-200/30 text-amber-100 text-xs font-semibold focus:outline-none cursor-pointer">
                <option value="ko">🇰🇷 한국어</option>
                <option value="en">🇺🇸 English</option>
                <option value="ja">🇯🇵 日本語</option>
                <option value="zh">🇨🇳 中文</option>
                <option value="es">🇪🇸 Español</option>
                <option value="fr">🇫🇷 Français</option>
            </select>

            <button onclick="openArchiveModal()" class="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-amber-100/15 hover:bg-amber-100/25 border border-amber-200/30 text-amber-50 transition text-xs sm:text-sm font-medium flex items-center gap-1.5">
                <i class="fa-solid fa-box-archive text-amber-300"></i>
                <span id="archiveBtnText">Archive</span>
                <span id="archiveCountBadge" class="px-1.5 py-0.5 text-[11px] rounded-full bg-red-600 text-white font-bold">0</span>
            </button>
        </div>
    </header>

    <!-- Step Bar -->
    <div class="w-full max-w-2xl mx-auto px-4 pt-4 pb-1">
        <div class="flex items-center justify-between relative text-xs">
            <div class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-amber-200/15 -z-10"></div>
            <div id="step-1-badge" class="flex flex-col items-center gap-1">
                <div class="w-7 h-7 rounded-full bg-amber-500 text-stone-950 font-bold flex items-center justify-center">1</div>
                <span id="step1Label">Postcard</span>
            </div>
            <div id="step-2-badge" class="flex flex-col items-center gap-1 opacity-50">
                <div class="w-7 h-7 rounded-full bg-stone-800 text-amber-200 border border-amber-200/30 font-bold flex items-center justify-center">2</div>
                <span id="step2Label">Write</span>
            </div>
            <div id="step-3-badge" class="flex flex-col items-center gap-1 opacity-50">
                <div class="w-7 h-7 rounded-full bg-stone-800 text-amber-200 border border-amber-200/30 font-bold flex items-center justify-center">3</div>
                <span id="step3Label">Seal</span>
            </div>
            <div id="step-4-badge" class="flex flex-col items-center gap-1 opacity-50">
                <div class="w-7 h-7 rounded-full bg-stone-800 text-amber-200 border border-amber-200/30 font-bold flex items-center justify-center">4</div>
                <span id="step4Label">Planets & Voyage</span>
            </div>
        </div>
    </div>

    <!-- Toast -->
    <div id="toastMessage" class="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-stone-900/95 border border-amber-300/40 text-amber-50 text-sm shadow-2xl flex items-center gap-2 opacity-0 pointer-events-none transition-all duration-300">
        <i class="fa-solid fa-sparkles text-amber-300"></i>
        <span id="toastText">Notice</span>
    </div>

    <main class="flex-1 flex flex-col items-center justify-center px-3 sm:px-4 py-5">

        <!-- STEP 1 -->
        <section id="stage-1" class="w-full max-w-2xl flex flex-col items-center text-center">
            <div class="mb-4">
                <div class="flex flex-wrap items-center justify-center gap-2 mb-2">
                    <span id="stage1Tag" class="inline-block px-3 py-1 rounded-full bg-indigo-400/15 text-amber-200 text-xs border border-amber-200/25">
                        <i class="fa-solid fa-sparkles text-amber-300 mr-1"></i>Cosmos & Wish Sanctuary
                    </span>
                    <span id="freeOfferBannerBadge" class="inline-block px-3 py-1 rounded-full bg-emerald-500/25 text-emerald-200 text-xs font-bold border border-emerald-300/45 shadow">
                        <i class="fa-solid fa-gift text-emerald-300 mr-1"></i>Up to 3 Free Moon Launches Included!
                    </span>
                </div>

                <h2 id="stage1Title" class="text-2xl sm:text-3xl font-display font-bold text-amber-50 mb-1.5">Click the Wish Postcard to Begin</h2>
                <p id="stage1Sub" class="text-xs sm:text-sm text-amber-100/85 max-w-xl mx-auto">
                    First-time contact includes up to 3 free Moon launches; from the 4th launch onward, paid voyages ($5.00+ min) unlock farther planets and galaxies.
                </p>
            </div>

            <div class="w-full max-w-xl rounded-3xl p-4 sm:p-6 bg-slate-950/75 border border-indigo-400/25 shadow-2xl relative overflow-hidden">
                <svg viewBox="0 0 520 110" class="w-full h-20 mb-2">
                    <defs>
                        <radialGradient id="nebulaGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.45"/>
                            <stop offset="55%" stop-color="#818cf8" stop-opacity="0.22"/>
                            <stop offset="100%" stop-color="#090c18" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <ellipse cx="260" cy="55" rx="230" ry="46" fill="url(#nebulaGlow)"/>
                    <circle cx="58" cy="28" r="2" fill="#fef08a"/>
                    <circle cx="115" cy="76" r="1.5" fill="#c7d2fe"/>
                    <circle cx="410" cy="26" r="2" fill="#fef08a"/>
                    <circle cx="465" cy="72" r="1.8" fill="#f9a8d4"/>
                    <circle cx="88" cy="56" r="12" fill="#fbbf24" opacity="0.85"/>
                    <ellipse cx="88" cy="56" rx="22" ry="5" fill="none" stroke="#fde68a" stroke-width="1.5" transform="rotate(-18 88 56)"/>
                    <path d="M 140 72 Q 260 15, 385 68" fill="none" stroke="rgba(253, 224, 71, 0.45)" stroke-width="1.6" stroke-dasharray="4 4"/>
                </svg>

                <div class="perspective-container flex justify-center my-1">
                    <div id="openingPostcard" onclick="handleClickStartPostcard()" class="hero-postcard-card animate-float cursor-pointer p-5 flex flex-col justify-between text-left">
                        <div class="flex items-start justify-between border-b border-amber-200/25 pb-2.5">
                            <div>
                                <span class="text-[10px] tracking-[0.22em] uppercase text-amber-300 font-bold">COSMIC WISH POSTCARD</span>
                                <div class="text-base sm:text-lg font-serif-editorial font-bold text-amber-50 mt-0.5">To the Moon & Beyond</div>
                            </div>
                            <div class="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-300/45 flex flex-col items-center justify-center text-emerald-200 text-[10px] font-bold">
                                <i class="fa-solid fa-moon text-amber-300 text-sm mb-0.5"></i>
                                <span id="postcardFreeStampLabel">3 FREE</span>
                            </div>
                        </div>

                        <div class="my-auto py-2">
                            <p class="font-serif-editorial italic text-sm sm:text-base text-amber-100/95 leading-snug">
                                "A quiet wish carried across starlight — up to 3 free Moon launches for first-timers, then paid voyages into deep space."
                            </p>
                        </div>

                        <div class="flex items-center justify-between pt-2 border-t border-amber-200/20 gap-2">
                            <span id="openPostcardHintText" class="px-3.5 py-1.5 rounded-full bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md">
                                <i class="fa-solid fa-hand-pointer"></i>
                                <span>Click Postcard to Write Wish</span>
                            </span>
                            <span id="quotaStatusMini" class="text-[11px] font-mono text-emerald-300">Free Left: 3/3</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- STEP 2 -->
        <section id="stage-2" class="hidden w-full max-w-3xl flex flex-col items-center">
            <div class="w-full max-w-[620px] bg-stone-900/80 border border-amber-200/20 rounded-2xl p-3 mb-3 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button onclick="setPaperTheme('hanji')" data-theme="hanji" class="theme-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-100 text-stone-900 ring-2 ring-amber-400">Korean Hanji</button>
                    <button onclick="setPaperTheme('starlight')" data-theme="starlight" class="theme-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 text-indigo-100">Deep Space</button>
                    <button onclick="setPaperTheme('blossom')" data-theme="blossom" class="theme-btn px-2.5 py-1 rounded-lg text-xs font-medium bg-rose-100 text-rose-900">Spring Blossom</button>
                </div>

                <div class="flex items-center gap-2 flex-wrap">
                    <select id="visibilitySelect" class="bg-stone-800 text-amber-100 text-xs rounded-lg px-2.5 py-1.5 border border-amber-300/30">
                        <option value="public">Public (Visible to All)</option>
                        <option value="private">Private (Only Me)</option>
                    </select>
                    <select id="fontSelector" onchange="changePostcardFont(this.value)" class="bg-stone-800 text-amber-100 text-xs rounded-lg px-2.5 py-1.5 border border-amber-200/25">
                        <option value="font-serif-editorial">Editorial Serif</option>
                        <option value="font-script">Handwritten Script</option>
                    </select>
                    <button onclick="flipPostcard()" class="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-300/40 text-amber-100 text-xs font-medium">
                        <i class="fa-solid fa-repeat mr-1"></i><span id="flipBtnText">Flip</span>
                    </button>
                </div>
            </div>

            <div class="postcard-scene">
                <div id="postcardCard" class="postcard-card">
                    <div id="postcardBackFace" class="postcard-face postcard-back paper-texture bg-[#fdf8ef] text-stone-800 p-5 sm:p-6 flex flex-col justify-between border-2 border-amber-900/15">
                        <div class="border-b border-current/15 pb-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div class="flex items-center gap-2 flex-1">
                                <label for="recipientInput" id="toLabel" class="text-xs sm:text-sm font-bold opacity-80 whitespace-nowrap">Recipient / Note :</label>
                                <input id="recipientInput" type="text" maxlength="30" placeholder="e.g., Future Me, Family, Dream" class="w-full bg-transparent border-b border-current/30 focus:border-current focus:outline-none text-sm font-serif-editorial">
                            </div>
                            <span id="postcardDateDisplay" class="text-xs opacity-65 font-mono">2026-12-18</span>
                        </div>

                        <div class="flex-1 my-3 flex flex-col">
                            <div class="flex justify-between text-xs opacity-65 mb-1">
                                <span id="wishPromptLabel">Write your wish with depth, height, and hope</span>
                                <span id="charCount">0 / 250</span>
                            </div>
                            <textarea id="wishTextarea" maxlength="250" oninput="updateCharCount()" placeholder="May this postcard travel across days of starlight toward distant planets and galaxies..." class="w-full flex-1 bg-transparent resize-none focus:outline-none font-serif-editorial text-base sm:text-lg leading-relaxed p-2 rounded-lg border border-dashed border-current/20"></textarea>
                        </div>

                        <div class="flex items-center justify-between pt-2 border-t border-current/15">
                            <div class="flex items-center gap-2">
                                <label for="senderInput" id="fromLabel" class="text-xs sm:text-sm font-bold opacity-80">From :</label>
                                <input id="senderInput" type="text" maxlength="25" placeholder="Your name" class="w-40 sm:w-48 bg-transparent border-b border-current/30 focus:border-current focus:outline-none text-sm font-serif-editorial">
                            </div>
                            <span class="text-[11px] font-mono opacity-60">COSMIC-POST</span>
                        </div>
                    </div>

                    <div id="postcardFrontFace" class="postcard-face postcard-front p-4 bg-white">
                        <div class="w-full h-full rounded-xl flex flex-col items-center justify-center text-center p-6 bg-gradient-to-b from-indigo-950 via-purple-900 to-amber-900 text-amber-50">
                            <i class="fa-solid fa-sparkles text-3xl text-amber-200 mb-3 animate-pulse"></i>
                            <p class="font-display text-xl font-bold">Multi-Day Cosmic Voyage</p>
                            <p class="text-xs sm:text-sm text-amber-100/80 mt-2">3 free Moon wishes for newcomers, then paid voyages across planets and galaxies.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button onclick="cancelAndResetAll()" class="px-4 py-2.5 rounded-full bg-rose-950/70 hover:bg-rose-900 text-rose-100 border border-rose-300/25 text-xs sm:text-sm font-medium transition">
                    <i class="fa-solid fa-xmark mr-1"></i><span id="cancelBtnText">Cancel</span>
                </button>
                <button onclick="clearDraftFields()" class="px-4 py-2.5 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-100 border border-amber-200/20 text-xs sm:text-sm font-medium transition">
                    <i class="fa-solid fa-eraser mr-1"></i><span id="clearDraftBtnText">Clear Text</span>
                </button>
                <button onclick="proceedToSeal()" class="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-bold text-sm transition shadow-lg">
                    <i class="fa-solid fa-stamp mr-1.5"></i><span id="goSealBtnText">Seal Envelope</span>
                </button>
            </div>
        </section>

        <!-- STEP 3 -->
        <section id="stage-3" class="hidden w-full max-w-xl flex flex-col items-center text-center">
            <div class="mb-4">
                <h2 id="sealStageTitle" class="text-2xl sm:text-3xl font-display font-bold text-amber-50 mb-1">Seal Your Wish in Wax</h2>
                <p id="sealStageSubtitle" class="text-sm text-amber-100/80">Click the center of the envelope to stamp your seal, or go back to edit.</p>
            </div>

            <div class="flex items-center gap-3 bg-stone-900/75 px-4 py-2 rounded-full border border-amber-200/20 mb-5">
                <span class="text-xs text-amber-200/80">Wax:</span>
                <button onclick="selectWaxColor('burgundy')" class="wax-color-btn w-6 h-6 rounded-full bg-gradient-to-br from-red-600 to-red-950 ring-2 ring-amber-300"></button>
                <button onclick="selectWaxColor('gold')" class="wax-color-btn w-6 h-6 rounded-full bg-gradient-to-br from-amber-300 to-amber-700"></button>
                <button onclick="selectWaxColor('forest')" class="wax-color-btn w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-950"></button>
            </div>

            <div class="perspective-container my-2">
                <div id="sealingEnvelope" onclick="stampWaxSeal()" class="envelope-wrapper open cursor-pointer">
                    <div class="envelope-back"></div>
                    <div class="envelope-inner-card paper-texture">
                        <p id="miniCardTo" class="text-xs text-stone-500 mb-1">To. Recipient</p>
                        <p id="miniCardPreview" class="font-serif-editorial text-stone-800 text-xs sm:text-sm line-clamp-3 italic px-2">"..."</p>
                        <p id="miniCardFrom" class="text-[11px] text-stone-500 mt-2 self-end">From. Traveler</p>
                    </div>
                    <div class="envelope-front"></div>
                    <div class="envelope-flap"></div>
                    <div id="waxSealStamp" class="wax-seal" style="background: radial-gradient(circle at 30% 30%, #dc2626, #7f1d1d);">
                        <div class="wax-seal-inner"><i class="fa-solid fa-star-and-crescent"></i></div>
                    </div>
                </div>
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <button onclick="cancelAndResetAll()" class="px-4 py-2.5 rounded-full bg-rose-950/70 hover:bg-rose-900 text-rose-100 border border-rose-300/25 text-xs sm:text-sm transition">
                    <i class="fa-solid fa-xmark mr-1"></i><span id="sealCancelBtnText">Cancel</span>
                </button>
                <button onclick="backToEditWish()" class="px-4 py-2.5 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-100 border border-amber-200/20 text-xs sm:text-sm transition">
                    <i class="fa-solid fa-pen mr-1"></i><span id="editWishBtnText">Edit Wish</span>
                </button>
                <button id="goToVoyageBtn" onclick="proceedToVoyageSetup()" disabled class="px-6 py-3 rounded-full bg-stone-700 text-stone-400 font-bold text-sm transition cursor-not-allowed">
                    <i class="fa-solid fa-planet-ringed mr-1.5"></i><span id="nextVoyageBtnText">Choose Destination Planet</span>
                </button>
            </div>
        </section>

        <!-- STEP 4 -->
        <section id="stage-4" class="hidden w-full max-w-5xl flex flex-col items-center">
            <div class="text-center mb-4">
                <h2 id="voyageTitle" class="text-2xl sm:text-3xl font-display font-bold text-amber-50 mb-1">Destination Selection, Free/Paid Rules & Multi-Day Voyage</h2>
                <p id="voyageSub" class="text-xs sm:text-sm text-amber-100/80">First 3 Moon launches are free for newcomers; paid voyages ($5.00+ min to pass crypto minimum limits) apply tapered pricing (+3% &lt;50%, +2% 50–100%, +1% &gt;100% + 5% network fee).</p>
            </div>

            <div class="w-full grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div class="lg:col-span-5 bg-stone-900/85 border border-amber-200/25 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between mb-1.5">
                            <label for="planetSelect" id="planetSelectLabel" class="text-xs font-semibold text-amber-200">
                                Destination Planet / Sector
                            </label>
                            <span id="voyageModeBadge" class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">FREE MOON ELIGIBLE</span>
                        </div>

                        <select id="planetSelect" onchange="updatePlanetPricingUI()" class="w-full bg-stone-800 text-amber-50 border border-amber-300/30 rounded-xl px-3 py-2.5 text-xs focus:outline-none"></select>

                        <div id="planetQuickList" class="mt-2.5 max-h-28 overflow-y-auto space-y-1 pr-1"></div>

                        <div class="grid grid-cols-3 gap-2 mt-3 text-center">
                            <div class="p-2 rounded-xl bg-stone-800/80 border border-amber-100/10">
                                <div class="text-[10px] text-amber-200/70">VOYAGE DAYS</div>
                                <div id="metricDays" class="text-xs sm:text-sm font-bold text-amber-300 font-mono mt-0.5">1 Day</div>
                            </div>
                            <div class="p-2 rounded-xl bg-stone-800/80 border border-amber-100/10">
                                <div class="text-[10px] text-amber-200/70">DISTANCE</div>
                                <div id="metricDepth" class="text-xs sm:text-sm font-bold text-indigo-300 font-mono mt-0.5">0.00004 LY</div>
                            </div>
                            <div class="p-2 rounded-xl bg-stone-800/80 border border-amber-100/10">
                                <div class="text-[10px] text-amber-200/70">BILLING RULE</div>
                                <div id="metricRateBracket" class="text-xs sm:text-sm font-bold text-emerald-300 font-mono mt-0.5">Free (1-3)</div>
                            </div>
                        </div>

                        <div class="mt-3 p-3 rounded-xl bg-black/35 border border-amber-100/10 space-y-1 text-xs">
                            <div class="flex justify-between text-amber-100/80">
                                <span>Cumulative Growth (<span id="growthPctDisplay">+0.0%</span>)</span>
                                <span id="adjustedBaseDisplay" class="font-mono">$5.00 USD</span>
                            </div>
                            <div class="flex justify-between text-amber-100/80">
                                <span>Full Route Total (+5% Network Fee)</span>
                                <span id="fullRouteTotalDisplay" class="font-mono">$5.25 USDT</span>
                            </div>
                            <div id="alreadyPaidRow" class="hidden flex justify-between text-emerald-300/90">
                                <span>Already Paid</span>
                                <span id="alreadyPaidDisplay" class="font-mono">-$0.00 USDT</span>
                            </div>
                            <div class="flex justify-between text-sm font-bold text-amber-300 pt-1.5 border-t border-amber-100/15">
                                <span id="payableLabel">Amount Due Now</span>
                                <span id="payableNowDisplay" class="font-mono text-emerald-300">$0.00 (Free)</span>
                            </div>
                        </div>

                        <div class="mt-2.5 p-2.5 rounded-xl bg-indigo-950/50 border border-indigo-400/25 text-[11px] flex items-center justify-between gap-2">
                            <span class="text-indigo-200 truncate"><i class="fa-solid fa-shield-halved text-amber-300 mr-1"></i><span id="gatewayStatusText">Server-side Checkout: POST /api/create-payment</span></span>
                            <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono shrink-0">NOWPayments</span>
                        </div>
                    </div>

                    <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <button onclick="backToSealStep()" class="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-100 text-xs border border-amber-200/20">
                            <i class="fa-solid fa-arrow-left mr-1"></i><span id="backSealBtnText">Back</span>
                        </button>
                        <button onclick="cancelAndResetAll()" class="px-3 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-100 text-xs border border-rose-300/20">
                            <i class="fa-solid fa-xmark mr-1"></i><span id="voyageCancelBtnText">Cancel</span>
                        </button>
                        <button id="launchVoyageBtn" onclick="requestPaymentAndLaunch()" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-bold text-xs sm:text-sm shadow-lg">
                            <i class="fa-solid fa-rocket mr-1"></i><span id="launchVoyageBtnText">Launch / Pay & Go</span>
                        </button>
                    </div>
                </div>

                <div class="lg:col-span-7 bg-slate-950/90 border border-indigo-400/25 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
                    <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-200 mb-2">
                            <span class="font-semibold"><i class="fa-solid fa-clock text-amber-300 mr-1.5"></i>Live Multi-Day Trajectory & Public Wishers</span>
                            <span id="liveDayClock" class="font-mono text-amber-300">Day 0.0 / 1.0</span>
                        </div>

                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2 bg-slate-900/90 px-2.5 py-1.5 rounded-xl border border-indigo-500/20 text-[11px]">
                            <span class="text-indigo-200/80"><i class="fa-solid fa-gauge-high text-amber-300 mr-1"></i>Time Pace:</span>
                            <div class="flex items-center gap-1">
                                <button type="button" onclick="setTimeSpeed(1)" data-speed="1" class="speed-btn px-2 py-0.5 rounded bg-amber-500 text-stone-950 font-bold">1d/s</button>
                                <button type="button" onclick="setTimeSpeed(3)" data-speed="3" class="speed-btn px-2 py-0.5 rounded bg-slate-800 text-indigo-100">3d/s</button>
                                <button type="button" onclick="setTimeSpeed(10)" data-speed="10" class="speed-btn px-2 py-0.5 rounded bg-slate-800 text-indigo-100">10d/s</button>
                                <button type="button" onclick="setTimeSpeed(30)" data-speed="30" class="speed-btn px-2 py-0.5 rounded bg-slate-800 text-indigo-100">30d/s</button>
                                <button type="button" onclick="setTimeSpeed(0)" data-speed="0" class="speed-btn px-2 py-0.5 rounded bg-slate-800 text-rose-200">Pause</button>
                            </div>
                        </div>

                        <svg id="galaxySvgMap" viewBox="0 0 520 175" class="w-full h-40 rounded-xl bg-gradient-to-b from-slate-950 via-indigo-950/75 to-slate-950 border border-indigo-500/20">
                            <path id="fullGalaxyPath" d="M 28 146 Q 115 104, 185 116 T 345 74 T 492 24" fill="none" stroke="rgba(165, 180, 252, 0.35)" stroke-width="2.2" stroke-dasharray="4 4"/>
                            <g id="planetNodesLayer"></g>
                            <g id="publicTravelersMapLayer"></g>
                            <circle id="wishBeaconDot" cx="28" cy="146" r="6.5" fill="#fef08a" stroke="#f97316" stroke-width="2.2"/>
                            <text id="myBeaconTag" x="36" y="142" fill="#fef08a" font-size="8.5" font-weight="bold">ME</text>
                        </svg>

                        <div id="nextPlanetPromptBox" class="hidden mt-2.5 p-2.5 rounded-xl bg-amber-950/65 border border-amber-400/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div class="text-amber-100">
                                <i class="fa-solid fa-forward-step text-amber-300 mr-1"></i>
                                <span id="nextPlanetPromptText">Next planet ready! Want to select the next planet and pay the difference?</span>
                            </div>
                            <button type="button" onclick="selectNextPlanetAndFocus()" class="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-[11px] whitespace-nowrap">
                                <i class="fa-solid fa-arrow-right mr-1"></i><span id="nextPlanetBtnLabel">Select Next Planet</span>
                            </button>
                        </div>

                        <div class="mt-2 space-y-1 text-xs">
                            <div id="liveSectorLabel" class="font-bold text-amber-300">Ready at Launchpad (Earth Orbit)</div>
                            <div id="liveStatusLabel" class="text-indigo-200/85">Select a destination, launch or pay via NOWPayments, and track multi-day progress.</div>
                        </div>

                        <div class="mt-2.5 pt-2 border-t border-indigo-500/20">
                            <div class="text-[11px] font-semibold text-cyan-300 mb-1.5">
                                <i class="fa-solid fa-users-viewfinder mr-1"></i>
                                <span id="publicWishersTitle">Public Wishers Moving in Real Time</span>
                            </div>
                            <div id="publicWishersList" class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-24 overflow-y-auto text-[11px]"></div>
                        </div>
                    </div>

                    <div class="mt-2.5">
                        <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div id="voyageProgressBar" class="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-indigo-400 transition-all duration-150" style="width: 0%;"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Archive Modal -->
    <div id="archiveModal" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="w-full max-w-xl bg-stone-900 border border-amber-200/25 rounded-2xl p-5 shadow-2xl max-h-[82vh] flex flex-col">
            <div class="flex items-center justify-between border-b border-amber-100/10 pb-3 mb-3">
                <h3 class="font-display font-bold text-lg text-amber-50"><i class="fa-solid fa-box-archive text-amber-300 mr-2"></i>COSMIC ARCHIVE</h3>
                <button onclick="closeArchiveModal()" class="w-8 h-8 rounded-full bg-stone-800 text-amber-100"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div id="archiveListContainer" class="flex-1 overflow-y-auto space-y-3"></div>
        </div>
    </div>

    <footer class="hp-site-footer w-full py-5 px-4 text-center text-xs text-amber-200/65 border-t border-amber-100/10 bg-black/35 space-y-2">
        <div class="font-medium text-amber-100/85">
            WISH-POSTCARD UNIVERSALEON · Up to 3 Free Moon Launches for Newcomers · Multi-Day Galaxy Tracker
        </div>
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px]">
            <button type="button" onclick="openFeedbackModal()" id="footerSupportLink" class="hover:text-amber-300 underline decoration-amber-300/30 underline-offset-2 cursor-pointer">Support / Feedback</button>
            <button type="button" onclick="openPolicyModal('terms')" id="footerTermsLink" class="hover:text-amber-300 underline decoration-amber-300/30 underline-offset-2 cursor-pointer">Terms</button>
            <button type="button" onclick="openPolicyModal('privacy')" id="footerPrivacyLink" class="hover:text-amber-300 underline decoration-amber-300/30 underline-offset-2 cursor-pointer">Privacy</button>
            <button type="button" onclick="openPolicyModal('refund')" id="footerRefundLink" class="hover:text-amber-300 underline decoration-amber-300/30 underline-offset-2 cursor-pointer">Refund</button>
            <a href="mailto:wishpostcard.support@gmail.com?subject=WISH-POSTCARD%20UNIVERSALEON%20Collaboration" id="footerCollabLink" class="hover:text-amber-300 underline decoration-amber-300/30 underline-offset-2">Collaboration</a>
        </div>
        <div id="footerLegalMeta" class="text-[10.5px] text-amber-200/55">
            WISH-POSTCARD UNIVERSALEON Team · <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300/90 hover:text-amber-200 underline decoration-amber-300/40 underline-offset-2">wishpostcard.support@gmail.com</a>
        </div>
    </footer>

    <!-- 시네마틱 5막 오프닝 쇼케이스 & 최근 발송자 실시간 전광판 -->
    <canvas id="hp-star-bg"></canvas>

    <div id="hp-hero-showcase" role="dialog" aria-modal="true" aria-label="WISH-POSTCARD UNIVERSALEON">
        <div class="hp-top-bar">
            <div class="hp-ticker-wrap">
                <span class="hp-ticker-label" id="hp-ticker-label">🔥 LIVE</span>
                <div class="hp-ticker-viewport" id="hp-ticker-viewport">
                    <div class="hp-ticker-item active">Loading cosmic launches…</div>
                </div>
            </div>

            <select id="hp-hero-lang-select" onchange="setLanguage(this.value)" aria-label="Language">
                <option value="ko">🇰🇷 한국어</option>
                <option value="en">🇺🇸 English</option>
                <option value="ja">🇯🇵 日本語</option>
                <option value="zh">🇨🇳 中文</option>
                <option value="es">🇪🇸 Español</option>
                <option value="fr">🇫🇷 Français</option>
            </select>
        </div>

        <div class="hp-showcase-layout">
            <!-- Left / Main Visual Stage: 5-Act Animated Wish Journey -->
            <div class="hp-visual-col">
                <div class="hp-stage-frame" id="hp-stage-frame">
                    <canvas class="hp-stage-canvas" id="hp-stage-canvas"></canvas>
                    <div class="hp-nebula-glow hp-nebula-a"></div>
                    <div class="hp-nebula-glow hp-nebula-b"></div>

                    <div class="hp-stage-act-pill" id="hp-stage-act-pill">
                        <span class="hp-stage-act-dot"></span>
                        <span id="hp-stage-act-text">ACT 1 / 5 · WRITING</span>
                    </div>

                    <div class="hp-stage">
                        <div class="hp-trail" id="hp-trail"></div>

                        <!-- Act 1 & 2: Glowing Postcard & Sealing -->
                        <div class="hp-envelope writing-glow" id="hp-envelope">
                            <div class="hp-flap"></div>
                            <div class="hp-card-header">
                                <span class="hp-card-title">WISH-POSTCARD UNIVERSALEON</span>
                                <span class="hp-card-stamp">✦</span>
                            </div>
                            <div class="hp-wish-writing">
                                <span id="hp-typed-text"></span><span class="hp-cursor" id="hp-cursor"></span><span class="hp-pen-icon" id="hp-pen-icon">✍️</span>
                            </div>
                            <div class="hp-card-lines">
                                <span></span>
                                <span></span>
                            </div>
                            <div class="hp-wax-ring"></div>
                            <div class="hp-wax">✦</div>
                        </div>

                        <!-- Act 3: Cosmic Red & Gold Mailbox Rocket -->
                        <div class="hp-mailbox-rocket" id="hp-mailbox-rocket">
                            <div class="hp-mailbox-slot"></div>
                            <div class="hp-mailbox-label">COSMIC POST</div>
                            <div style="font-size:22px;margin-top:4px;">✦</div>
                            <div class="hp-mailbox-flame"></div>
                        </div>

                        <!-- Act 4: Deep-Space Voyage -->
                        <div class="hp-voyage-scene" id="hp-voyage-scene">
                            <svg class="hp-voyage-arc" viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden="true">
                                <defs>
                                    <linearGradient id="hpArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                                        <stop offset="0%" stop-color="rgba(255,212,71,0.08)" />
                                        <stop offset="55%" stop-color="rgba(255,226,138,0.65)" />
                                        <stop offset="100%" stop-color="rgba(240,171,252,0.9)" />
                                    </linearGradient>
                                </defs>
                                <path d="M 70 290 Q 260 110 495 104" fill="none" stroke="url(#hpArcGrad)" stroke-width="2.5" stroke-linecap="round" />
                            </svg>
                            <div class="hp-voyage-ring-planet"></div>
                            <div class="hp-voyage-dest-orb"></div>
                            <div class="hp-voyage-comet">
                                <span class="hp-voyage-comet-tail"></span>
                                <span>💌</span>
                            </div>
                        </div>

                        <!-- Act 5: Arrival & Wish Come True -->
                        <div class="hp-planet-scene" id="hp-planet-scene">
                            <div class="hp-arrival-halo">
                                <div class="hp-arrival-ring r1"></div>
                                <div class="hp-arrival-ring r2"></div>
                                <div class="hp-planet-orb" id="hp-planet-orb">
                                    <div class="hp-arrival-spark"></div>
                                </div>
                            </div>
                            <div class="hp-planet-name" id="hp-planet-name">🌕 Moon · Tranquility Base</div>
                            <div class="hp-wish-arrived-pill" id="hp-wish-arrived-pill">✨ Wish Arrived · Dream Illuminates</div>
                        </div>
                    </div>
                </div>

                <!-- 5-Act Interactive Progress Pills -->
                <div class="hp-act-bar" role="tablist" aria-label="Wish Journey Acts">
                    <button type="button" class="hp-act-pill active" data-act="0" id="hp-act-btn-0">1 Write</button>
                    <button type="button" class="hp-act-pill" data-act="1" id="hp-act-btn-1">2 Seal</button>
                    <button type="button" class="hp-act-pill" data-act="2" id="hp-act-btn-2">3 Launch</button>
                    <button type="button" class="hp-act-pill" data-act="3" id="hp-act-btn-3">4 Voyage</button>
                    <button type="button" class="hp-act-pill" data-act="4" id="hp-act-btn-4">5 Arrival</button>
                </div>

                <div id="hp-showcase-caption">1. Handwrite your wish on the postcard</div>
                <div id="hp-showcase-sub">Tap the action button anytime to begin</div>
            </div>

            <!-- Right Side Action Panel -->
            <div class="hp-cta-col">
                <span class="hp-badge" id="hp-hero-badge">🌙 3 Free Moon Launches</span>
                <h2 class="hp-cta-title" id="hp-hero-title">Write, Seal &amp; Launch<br>Your Wish to Space</h2>
                <p class="hp-cta-desc" id="hp-hero-desc">
                    Handwrite your wish, seal it in golden wax, and watch it travel across planets toward your destination. Custom worlds get 50% off every 2nd launch.
                </p>

                <div class="hp-feature-chips">
                    <span class="hp-feature-chip" id="hp-chip-1">🌙 $0.00 Free Moon ×3</span>
                    <span class="hp-feature-chip" id="hp-chip-2">🛰️ Multi-Day Tracker</span>
                    <span class="hp-feature-chip" id="hp-chip-3">🌌 50% Off 2nd Custom</span>
                </div>

                <div class="hp-cta-actions">
                    <button id="hp-start-now-btn" type="button">✉️ Write Wish Postcard</button>
                    <div class="hp-secondary-row">
                        <button id="hp-hero-archive-btn" type="button" onclick="openArchiveFromShowcase()" class="hp-secondary-btn">
                            📦 Cosmic Archive
                        </button>
                        <button id="hp-hero-ad-btn" type="button" onclick="openGlobalAd()" class="hp-secondary-btn">
                            🌍 Global Info
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <button id="hp-floating-reopen" type="button">🚀 Replay Launch</button>

    <!-- 나만의 상상의 세계 / 의견 제안 플로팅 버튼 -->
    <div class="hp-floating-left-bar">
        <button type="button" onclick="openCustomWorldModal()" class="px-3.5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[11.5px] font-bold shadow-lg border border-purple-300/40 cursor-pointer">
            🌌 상상의 세계 추가 (2회마다 50% 할인)
        </button>
        <button type="button" onclick="openFeedbackModal()" class="px-3 py-2 rounded-full bg-stone-900/92 hover:bg-stone-800 text-amber-200 text-[11.5px] font-semibold shadow-lg border border-amber-300/35 cursor-pointer">
            💡 개선·목적지 제안
        </button>
    </div>

    <!-- 글로벌 안내 모달 (버튼 클릭 시에만 표시) -->
    <div id="hp-global-ad-modal" class="hidden" role="dialog" aria-modal="true" onclick="if (event.target === this) closeGlobalAd(false)">
        <div class="w-full max-w-md rounded-3xl bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 border border-amber-300/45 p-6 text-center shadow-2xl text-amber-50 relative">
            <div class="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-bold mb-3">
                🌍 GLOBAL LAUNCH · KOREA &amp; WORLDWIDE
            </div>
            <h3 class="text-xl sm:text-2xl font-display font-bold mb-2">Send Your Wish Anywhere<br>In Space &amp; Imagination</h3>
            <p class="text-xs sm:text-sm text-indigo-100/90 leading-relaxed mb-4">
                Write, seal, and launch your wish postcard from anywhere on Earth.<br>
                <strong class="text-amber-300">50% off every 2nd Custom World!</strong>
            </p>
            <div class="grid grid-cols-2 gap-2 text-[11px] mb-5">
                <div id="hp-ad-badge-left" class="p-2.5 rounded-xl bg-white/10 border border-white/15">🌙 <strong>3 Free</strong> Moon Launches</div>
                <div id="hp-ad-badge-right" class="p-2.5 rounded-xl bg-amber-500/20 border border-amber-300/30">🌌 Custom Worlds <strong>50% Off Every 2nd</strong></div>
            </div>
            <div class="flex gap-2 justify-center">
                <button type="button" onclick="closeGlobalAd(true)" class="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-stone-950 font-extrabold text-xs sm:text-sm shadow-lg cursor-pointer">
                    Launch Your Wish Now 🚀
                </button>
                <button type="button" id="hp-ad-close-btn" onclick="closeGlobalAd(false)" class="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-100 text-xs cursor-pointer">
                    Close
                </button>
            </div>
        </div>
    </div>

    <!-- Custom World In-App Modal (replaces window.prompt) -->
    <div id="customWorldModal" class="hidden fixed inset-0 z-[10060] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" onclick="if (event.target === this) closeCustomWorldModal()">
        <div class="w-full max-w-md rounded-2xl bg-stone-900 border border-purple-300/35 p-5 shadow-2xl text-amber-50">
            <div class="flex items-center justify-between border-b border-amber-100/10 pb-3 mb-3">
                <h3 id="customWorldModalTitle" class="font-display font-bold text-base text-purple-200">🌌 Add Custom World</h3>
                <button type="button" onclick="closeCustomWorldModal()" class="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-100 text-sm cursor-pointer">✕</button>
            </div>
            <p id="customWorldModalDesc" class="text-xs text-amber-100/80 mb-3 leading-relaxed"></p>
            <input id="customWorldNameInput" type="text" maxlength="40" placeholder="e.g., Future Seoul 2050, Parallel Universe" class="w-full bg-stone-800 border border-purple-300/30 rounded-xl px-3 py-2.5 text-sm text-amber-50 focus:outline-none focus:border-purple-400 mb-4">
            <div class="flex justify-end gap-2">
                <button type="button" onclick="closeCustomWorldModal()" id="customWorldCancelBtn" class="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-100 text-xs cursor-pointer">Cancel</button>
                <button type="button" onclick="submitCustomWorldModal()" id="customWorldSubmitBtn" class="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs cursor-pointer">Add World</button>
            </div>
        </div>
    </div>

    <!-- Support / Feedback In-App Modal (replaces window.prompt) -->
    <div id="feedbackModal" class="hidden fixed inset-0 z-[10060] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" onclick="if (event.target === this) closeFeedbackModal()">
        <div class="w-full max-w-md rounded-2xl bg-stone-900 border border-amber-200/30 p-5 shadow-2xl text-amber-50">
            <div class="flex items-center justify-between border-b border-amber-100/10 pb-3 mb-3">
                <h3 id="feedbackModalTitle" class="font-display font-bold text-base text-amber-200">💡 Support & Feedback</h3>
                <button type="button" onclick="closeFeedbackModal()" class="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-100 text-sm cursor-pointer">✕</button>
            </div>
            <p id="feedbackModalDesc" class="text-xs text-amber-100/80 mb-3 leading-relaxed"></p>
            <input id="feedbackSenderInput" type="text" maxlength="30" placeholder="Name / Nickname (optional)" class="w-full bg-stone-800 border border-amber-200/20 rounded-xl px-3 py-2 text-xs text-amber-50 focus:outline-none focus:border-amber-400 mb-2.5">
            <textarea id="feedbackMessageInput" rows="4" maxlength="500" placeholder="Share ideas, bug reports, or new destination worlds..." class="w-full bg-stone-800 border border-amber-200/20 rounded-xl px-3 py-2 text-sm text-amber-50 focus:outline-none focus:border-amber-400 resize-none mb-2"></textarea>
            <div id="feedbackContactMeta" class="text-[11px] text-amber-200/60 mb-4"></div>
            <div class="flex justify-end gap-2">
                <button type="button" onclick="closeFeedbackModal()" id="feedbackCancelBtn" class="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-100 text-xs cursor-pointer">Cancel</button>
                <button type="button" onclick="submitFeedbackModal()" id="feedbackSubmitBtn" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs cursor-pointer">Submit</button>
            </div>
        </div>
    </div>

    <!-- Legal / Policy In-App Modal (Terms / Privacy / Refund) -->
    <div id="policyModal" class="hidden fixed inset-0 z-[10060] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" onclick="if (event.target === this) closePolicyModal()">
        <div class="w-full max-w-lg rounded-2xl bg-stone-900 border border-amber-200/30 p-5 shadow-2xl max-h-[82vh] flex flex-col text-amber-50">
            <div class="flex items-center justify-between border-b border-amber-100/10 pb-3 mb-3">
                <h3 id="policyModalTitle" class="font-display font-bold text-base text-amber-100">WISH-POSTCARD UNIVERSALEON</h3>
                <button type="button" onclick="closePolicyModal()" class="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-100 text-sm cursor-pointer">✕</button>
            </div>
            <div class="flex gap-1.5 mb-3">
                <button type="button" onclick="openPolicyModal('terms')" id="policyTabTerms" class="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-500 text-stone-950 cursor-pointer">Terms</button>
                <button type="button" onclick="openPolicyModal('privacy')" id="policyTabPrivacy" class="px-3 py-1 rounded-lg text-xs font-semibold bg-stone-800 text-amber-100 cursor-pointer">Privacy</button>
                <button type="button" onclick="openPolicyModal('refund')" id="policyTabRefund" class="px-3 py-1 rounded-lg text-xs font-semibold bg-stone-800 text-amber-100 cursor-pointer">Refund</button>
            </div>
            <div id="policyModalBody" class="flex-1 overflow-y-auto text-xs sm:text-sm text-amber-100/85 leading-relaxed space-y-2.5 pr-1"></div>
            <div class="mt-4 pt-3 border-t border-amber-100/10 flex justify-end">
                <button type="button" onclick="closePolicyModal()" id="policyCloseBtn" class="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-100 text-xs cursor-pointer">Close</button>
            </div>
        </div>
    </div>

    <script>
        const SUPABASE_URL = 'https://gccvwlpsfgefimvlafnn.supabase.co';
        const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fW9SWbEv3_3RiONk1X4usw_aSYgSuK0';

        const STORAGE_KEY = 'hope_postcard_planets_v8';
        const MOON_FREE_COUNT_KEY = 'hope_postcard_moon_free_used_v1';
        const CUSTOM_WORLD_COUNT_KEY = 'hope_postcard_custom_world_count_v1';
        const FEEDBACK_STORAGE_KEY = 'hope_postcard_feedback_v1';
        const LANG_STORAGE_KEY = 'hope_postcard_lang_v1';
        const NOWPAYMENTS_LINK_KEY = 'hope_postcard_nowpayments_url';
        const FREE_MOON_LIMIT = 3;
        const BASE_FEE_USD = 5.00;
        const MIN_PAYMENT_USD = 5.00;
        const NETWORK_FEE_RATE = 0.05;

        const PLANET_DESTINATIONS = [
            { id: 0,  steps: 0,  nameEn: 'Moon · Tranquility Base',     nameKo: '달 · 고요의 바다 기지',     days: 1,   distanceLabel: '0.00004 LY', x: 28,  y: 146 },
            { id: 1,  steps: 3,  nameEn: 'Mars · Olympus Station',      nameKo: '화성 · 올림푸스 정거장',    days: 3,   distanceLabel: '0.00024 LY', x: 78,  y: 126 },
            { id: 2,  steps: 6,  nameEn: 'Jupiter · Europa Orbit',      nameKo: '목성 · 유로파 궤도',        days: 7,   distanceLabel: '0.00082 LY', x: 132, y: 114 },
            { id: 3,  steps: 10, nameEn: 'Saturn · Titan Rings',        nameKo: '토성 · 타이탄 고리',        days: 14,  distanceLabel: '0.00150 LY', x: 185, y: 116 },
            { id: 4,  steps: 14, nameEn: 'Neptune · Triton Frontier',   nameKo: '해왕성 · 트리톤 경계',      days: 21,  distanceLabel: '0.00470 LY', x: 238, y: 100 },
            { id: 5,  steps: 18, nameEn: 'Alpha Centauri · Proxima',    nameKo: '알파 센타우리 · 프록시마',  days: 45,  distanceLabel: '4.24 LY',    x: 290, y: 86  },
            { id: 6,  steps: 24, nameEn: 'Sirius · Brightest Star',     nameKo: '시리우스 · 천랑성 항구',    days: 90,  distanceLabel: '8.60 LY',    x: 345, y: 74  },
            { id: 7,  steps: 32, nameEn: 'Orion Nebula · Star Nursery', nameKo: '오리온 성운 · 별의 요람',   days: 180, distanceLabel: '1,344 LY',   x: 396, y: 56  },
            { id: 8,  steps: 42, nameEn: 'Ewha Blossom Cluster',        nameKo: '이화 백화 성단',            days: 270, distanceLabel: '3,200 LY',   x: 445, y: 38  },
            { id: 9,  steps: 55, nameEn: 'Ewha Galaxy Rim (Edge)',      nameKo: '이화우주 끝부분 경계',      days: 365, distanceLabel: '4,800 LY',   x: 492, y: 24  }
        ];

        const PUBLIC_WISHERS = [
            { name: 'Mira', targetId: 1, elapsedDays: 1.4, wish: 'Peace & healing for family' },
            { name: 'Jin',  targetId: 2, elapsedDays: 3.8, wish: 'New career breakthrough' },
            { name: 'Sora', targetId: 5, elapsedDays: 19.5, wish: 'Courage for a fresh start' },
            { name: 'Leo',  targetId: 8, elapsedDays: 112.0, wish: 'Health & light to all' }
        ];

        const I18N_DICT = {
            ko: {
                headerSubtitle: '첫 방문자 달 3회 무료 발사 · 4회차부터 유료 전환($5.00+)',
                archiveBtn: '보관함',
                stage1Title: '소망 엽서를 눌러 시작하세요',
                stage1Sub: '처음 접속자에게 달 발송을 3회까지 무료로 제공하며, 4번째부터는 최소 $5.00 이상 유료로 전환되어 더 먼 행성과 상상의 세계로 이어집니다.',
                customWorldBtn: '🌌 상상의 세계 추가 (2회마다 50% 할인)',
                feedbackBtn: '💡 개선·목적지 제안',
                adBadge: '🌍 GLOBAL LAUNCH · 전 세계 발송',
                adTitle: '우주와 상상의 세계 어디든<br>당신의 소망을 보내세요',
                adDesc: '손으로 적어 밀봉한 소망 엽서를 우주 우체통에 띄워 보세요.<br><strong class="text-amber-300">상상의 세계는 2회마다 50% 할인!</strong>',
                adCta: '지금 소망 엽서 보내기 🚀',
                adClose: '닫기',
                adStatLeft: '🌙 달 발사 <strong>3회 무료</strong>',
                adStatRight: '🌌 상상의 세계 <strong>50% 교차 할인</strong>',
                heroBadge: '🌙 달 발사 3회 무료 체험',
                heroTitle: '소원을 쓰고 봉인해<br>우주로 쏘아올리세요',
                heroDesc: '손글씨로 소원을 적고 금빛 봉인 후 우주 우체통에 넣어 발사해 보세요. 상상의 세계는 2회마다 50% 할인 혜택이 적용됩니다.',
                heroStartBtn: '✉️ 소망 엽서 쓰기',
                heroAdBtn: '🌍 글로벌 안내',
                heroReopenBtn: '🚀 발사 연출 다시 보기',
                tickerLabel: '🔥 최근 발송',
                tickerEmpty: '첫 번째 우주 소망 엽서의 주인공이 되어 보세요! <strong>(달 발사 3회 무료)</strong>',
                step1: '1. 소중한 소원을 손으로 엽서에 적습니다',
                step2: '2. 봉투를 접어 마음을 밀봉합니다',
                step3: '3. 금빛 봉인 완료 · 우주 우체통 등장!',
                step4: '4. 우주 우체통 속으로 쏙! 발사 준비 🚀',
                step5: '5. 우주 우체통이 별빛을 가르며 발사! ✨',
                step6: '6. 목적지에 무사히 도착!',
                stepSubStart: '실행 버튼으로 언제든 바로 시작할 수 있어요',
                stepSubSeal: '금빛 왁스 도장이 찍힙니다',
                stepSubBox: '우주 우체통에 소망 엽서를 넣습니다',
                stepSubOrbit: '우주 궤도로 날아오릅니다',
                stepSubFly: '으로 향하는 중…',
                stepSubDone: '다음 소망 엽서 발사가 이어집니다…',
                sampleWishes: [
                    '사랑하는 가족 모두가 건강하고 행복하기를…',
                    '올해 꼭 꿈꾸던 목표를 이루고 싶습니다!',
                    '나만의 상상의 세계로 떠나는 따뜻한 소원!'
                ],
                samplePlanets: [
                    '🌕 달 · 고요의 바다 기지 도달!',
                    '🔴 화성 · 올림푸스 정거장 도달!',
                    '🪐 목성 · 유로파 궤도 도달!',
                    '🌌 상상의 세계 · Imagination Rim 도달!'
                ],
                heroArchiveBtn: "📦 Cosmic 보관함",
                chip1: "🌙 달 $0.00 무료 ×3",
                chip2: "🛰️ 다일 항행 트래커",
                chip3: "🌌 상상의 세계 50% 교차할인",
                actPills: ["1 작성", "2 봉인", "3 발사", "4 항행", "5 도착"],
                actTags: ["ACT 1 / 5 · WRITING", "ACT 2 / 5 · SEALING", "ACT 3 / 5 · LAUNCH", "ACT 4 / 5 · DEEP-SPACE VOYAGE", "ACT 5 / 5 · WISH ARRIVED"],
                arrivedPill: "✨ 소원 도착 · 꿈이 빛납니다",
                stepVoyage: "4. 별빛과 행성 고리를 지나 목적지로 깊은 우주 항행 중…",
                stepVoyageSub: "당신의 소원이 은하를 건너 빛으로 날아갑니다",
                stepArrival: "5. 목적지 도착! 소원의 빛이 행성 주변에 퍼집니다 ✨"
            },
            en: {
                headerSubtitle: '3 free Moon launches for newcomers · Paid ($5.00+ min) from the 4th launch onward',
                archiveBtn: 'Archive',
                stage1Title: 'Click the Wish Postcard to Begin',
                stage1Sub: 'First-time contact includes up to 3 free Moon launches; from the 4th launch onward, paid voyages ($5.00+ min) unlock farther planets and custom worlds.',
                customWorldBtn: '🌌 Add Custom World (50% Off Every 2nd)',
                feedbackBtn: '💡 Suggest Feature / World',
                adBadge: '🌍 GLOBAL LAUNCH · KOREA & WORLDWIDE',
                adTitle: 'Send Your Wish Anywhere<br>In Space & Imagination',
                adDesc: 'Write, seal, and launch your wish postcard from anywhere on Earth.<br><strong class="text-amber-300">50% off every 2nd Custom World!</strong>',
                adCta: 'Launch Your Wish Now 🚀',
                adClose: 'Close',
                adStatLeft: '🌙 <strong>3 Free</strong> Moon Launches',
                adStatRight: '🌌 Custom Worlds <strong>50% Off Every 2nd</strong>',
                heroBadge: '🌙 3 Free Moon Launches',
                heroTitle: 'Write, Seal & Launch<br>Your Wish to Space',
                heroDesc: 'Handwrite your wish, seal it in golden wax, and launch it via the cosmic postbox. Custom worlds get 50% off every 2nd launch.',
                heroStartBtn: '✉️ Write Wish Postcard',
                heroAdBtn: '🌍 Global Info',
                heroReopenBtn: '🚀 Replay Launch',
                tickerLabel: '🔥 LIVE',
                tickerEmpty: 'Be the first to launch a cosmic wish postcard! <strong>(3 Free Moon Launches)</strong>',
                step1: '1. Handwrite your wish on the postcard',
                step2: '2. Fold the flap and seal your wish',
                step3: '3. Golden wax stamped · Cosmic postbox ready!',
                step4: '4. Slipped into the postbox · Liftoff prep 🚀',
                step5: '5. Cosmic postbox blasts through starlight! ✨',
                step6: '6. Arrived safely at destination!',
                stepSubStart: 'Tap the action button anytime to begin',
                stepSubSeal: 'Golden wax seal stamped',
                stepSubBox: 'Dropping wish postcard into the postbox',
                stepSubOrbit: 'Soaring into cosmic orbit',
                stepSubFly: ' en route…',
                stepSubDone: 'Next cosmic postcard launch continues…',
                sampleWishes: [
                    'May my whole family stay healthy and happy…',
                    'I hope to achieve my dream goal this year!',
                    'A warm wish flying into my own imagined world!'
                ],
                samplePlanets: [
                    '🌕 Moon · Tranquility Base Reached!',
                    '🔴 Mars · Olympus Station Reached!',
                    '🪐 Jupiter · Europa Orbit Reached!',
                    '🌌 Custom World · Imagination Rim Reached!'
                ],
                heroArchiveBtn: "📦 Cosmic Archive",
                chip1: "🌙 $0.00 Free Moon ×3",
                chip2: "🛰️ Multi-Day Tracker",
                chip3: "🌌 50% Off 2nd Custom",
                actPills: ["1 Write", "2 Seal", "3 Launch", "4 Voyage", "5 Arrival"],
                actTags: ["ACT 1 / 5 · WRITING", "ACT 2 / 5 · SEALING", "ACT 3 / 5 · LAUNCH", "ACT 4 / 5 · DEEP-SPACE VOYAGE", "ACT 5 / 5 · WISH ARRIVED"],
                arrivedPill: "✨ Wish Arrived · Dream Illuminates",
                stepVoyage: "4. Voyaging past twinkling stars & ringed planets…",
                stepVoyageSub: "Your wish glides across the nebula toward its world",
                stepArrival: "5. Arrived! Golden light illuminates your dream ✨"
            },
            ja: {
                headerSubtitle: '初回3回まで月へ無料発送 · 4回目以降は有料($5.00以上)',
                archiveBtn: 'アーカイブ',
                stage1Title: '願いのポストカードをクリックして開始',
                stage1Sub: '初回3回まで月への無料発送を提供。4回目以降はより遠い惑星や想像の世界へ旅立ちます。',
                customWorldBtn: '🌌 想像の世界を追加 (2回ごとに50%オフ)',
                feedbackBtn: '💡 改善・目的地の提案',
                adBadge: '🌍 GLOBAL LAUNCH · 世界中へ発送',
                adTitle: '宇宙と想像の世界どこへでも<br>あなたの願いを届けよう',
                adDesc: '手書きで封印した願いのポストカードを宇宙ポストへ。<br><strong class="text-amber-300">想像の世界は2回ごとに50%割引！</strong>',
                adCta: '今すぐ願いを送る 🚀',
                adClose: '閉じる',
                adStatLeft: '🌙 月への発送 <strong>3回無料</strong>',
                adStatRight: '🌌 想像の世界 <strong>2回ごとに50%割引</strong>',
                heroBadge: '🌙 月へ3回まで無料発送',
                heroTitle: '願いを書いて封印し<br>宇宙へ打ち上げよう',
                heroDesc: '手書きで願いを書き、金の封蝋でとじて宇宙ポストから打ち上げましょう。想像の世界は2回ごとに50%オフ。',
                heroStartBtn: '✉️ 願いを書く',
                heroAdBtn: '🌍 グローバル案内',
                heroReopenBtn: '🚀 打ち上げをもう一度見る',
                tickerLabel: '🔥 最新発送',
                tickerEmpty: '最初の宇宙ポストカードを打ち上げましょう！<strong>(月へ3回無料)</strong>',
                step1: '1. ポストカードに手書きで願いを書きます',
                step2: '2. フラップを閉じて心を封じ込めます',
                step3: '3. 金の封蝋完了 · 宇宙ポスト登場！',
                step4: '4. 宇宙ポストの中へ · 発射準備 🚀',
                step5: '5. 星明かりを切り裂いて打ち上げ！ ✨',
                step6: '6. 目的地に無事到着！',
                stepSubStart: 'いつでもボタンから始められます',
                stepSubSeal: '金の封蝋スタンプが押されました',
                stepSubBox: '宇宙ポストに願いを投函中',
                stepSubOrbit: '宇宙軌道へと飛び立ちます',
                stepSubFly: ' へ向けて航行中…',
                stepSubDone: '次の打ち上げシーンへ続きます…',
                sampleWishes: [
                    '家族みんなが健康で幸せでありますように…',
                    '今年こそ夢の目標を叶えたいです！',
                    '自分だけの想像の世界へ届ける温かい願い！'
                ],
                samplePlanets: [
                    '🌕 月 · 静かの海基地に到着！',
                    '🔴 火星 · オリンポス基地に到着！',
                    '🪐 木星 · エウロパ軌道に到着！',
                    '🌌 想像の世界 · 境界に到着！'
                ],
                heroArchiveBtn: "📦 アーカイブ",
                chip1: "🌙 月 $0.00 無料 ×3",
                chip2: "🛰️ マルチデイ追跡",
                chip3: "🌌 想像世界 2回目50%オフ",
                actPills: ["1 書く", "2 封印", "3 発射", "4 航行", "5 到着"],
                actTags: ["ACT 1 / 5 · WRITING", "ACT 2 / 5 · SEALING", "ACT 3 / 5 · LAUNCH", "ACT 4 / 5 · DEEP-SPACE VOYAGE", "ACT 5 / 5 · WISH ARRIVED"],
                arrivedPill: "✨ 願い到着 · 夢が輝きます",
                stepVoyage: "4. 環のある惑星と星雲を越えて深宇宙を航行中…",
                stepVoyageSub: "あなたの願いが光となって銀河を渡ります",
                stepArrival: "5. 目的地到着！黄金の光が夢を照らします ✨"
            },
            zh: {
                headerSubtitle: '新用户享3次免费月球发射 · 第4次起收费($5.00起)',
                archiveBtn: '档案馆',
                stage1Title: '点击心愿明信片开始旅程',
                stage1Sub: '首次访问可免费发送3次月球明信片，第4次起解锁更远的行星与想象世界。',
                customWorldBtn: '🌌 添加想象世界 (每2次享5折)',
                feedbackBtn: '💡 建议功能 / 目的地',
                adBadge: '🌍 GLOBAL LAUNCH · 全球同步上线',
                adTitle: '将你的心愿寄往宇宙与<br>想象世界的任何角落',
                adDesc: '亲手写下并封存你的心愿明信片，投入宇宙邮筒发射。<br><strong class="text-amber-300">想象世界每2次享50%折扣！</strong>',
                adCta: '立即发射心愿 🚀',
                adClose: '关闭',
                adStatLeft: '🌙 月球发射 <strong>3次免费</strong>',
                adStatRight: '🌌 想象世界 <strong>每2次享5折</strong>',
                heroBadge: '🌙 月球发射 3 次免费',
                heroTitle: '写下心愿并封存<br>发射向浩瀚宇宙',
                heroDesc: '手写心愿、盖上金色火漆印章并投入宇宙邮筒发射。想象世界每2次享50%折扣。',
                heroStartBtn: '✉️ 书写心愿明信片',
                heroAdBtn: '🌍 全球说明',
                heroReopenBtn: '🚀 重播发射动画',
                tickerLabel: '🔥 最新发射',
                tickerEmpty: '成为首位发射宇宙心愿明信片的人吧！<strong>(月球3次免费)</strong>',
                step1: '1. 在明信片上手写你的心愿',
                step2: '2. 合上信封封存你的心愿',
                step3: '3. 金色火漆印章完成 · 宇宙邮筒出现！',
                step4: '4. 投入宇宙邮筒 · 准备升空 🚀',
                step5: '5. 宇宙邮筒划破星光发射！ ✨',
                step6: '6. 安全抵达目的地！',
                stepSubStart: '随时点击按钮即可开始',
                stepSubSeal: '金色火漆印章已盖好',
                stepSubBox: '正在将明信片投入宇宙邮筒',
                stepSubOrbit: '飞向宇宙轨道',
                stepSubFly: ' 飞行中…',
                stepSubDone: '即将播放下一段心愿发射…',
                sampleWishes: [
                    '愿挚爱的家人都健康平安、幸福快乐…',
                    '今年一定要实现心中的梦想目标！',
                    '飞向属于我自己的想象世界的温暖心愿！'
                ],
                samplePlanets: [
                    '🌕 月球 · 静海基地已抵达！',
                    '🔴 火星 · 奥林匹斯站已抵达！',
                    '🪐 木星 · 欧罗巴轨道已抵达！',
                    '🌌 想象世界 · 边缘已抵达！'
                ],
                heroArchiveBtn: "📦 宇宙档案馆",
                chip1: "🌙 月球 $0.00 免费 ×3",
                chip2: "🛰️ 多日航行追踪",
                chip3: "🌌 想象世界第2次5折",
                actPills: ["1 书写", "2 封存", "3 发射", "4 航行", "5 抵达"],
                actTags: ["ACT 1 / 5 · WRITING", "ACT 2 / 5 · SEALING", "ACT 3 / 5 · LAUNCH", "ACT 4 / 5 · DEEP-SPACE VOYAGE", "ACT 5 / 5 · WISH ARRIVED"],
                arrivedPill: "✨ 心愿已抵达 · 梦想点亮",
                stepVoyage: "4. 穿越璀璨星河与光环行星，向深空航行…",
                stepVoyageSub: "你的心愿正化作星光飞向目标星球",
                stepArrival: "5. 成功抵达！金色光芒照亮你的梦想 ✨"
            },
            es: {
                headerSubtitle: '3 envíos gratis a la Luna · De pago ($5.00+ mín.) desde el 4.º',
                archiveBtn: 'Archivo',
                stage1Title: 'Haz clic en la postal de deseos para comenzar',
                stage1Sub: 'Incluye hasta 3 lanzamientos gratis a la Luna; a partir del 4.º podrás viajar a planetas lejanos y mundos imaginarios.',
                customWorldBtn: '🌌 Añadir Mundo Imaginario (50% cada 2.º)',
                feedbackBtn: '💡 Sugerir función / destino',
                adBadge: '🌍 GLOBAL LAUNCH · TODO EL MUNDO',
                adTitle: 'Envía tu deseo a cualquier lugar<br>del espacio y la imaginación',
                adDesc: 'Escribe, sella y lanza tu postal al buzón espacial.<br><strong class="text-amber-300">¡50% de descuento cada 2.º mundo!</strong>',
                adCta: 'Enviar mi deseo ahora 🚀',
                adClose: 'Cerrar',
                adStatLeft: '🌙 <strong>3 envíos gratis</strong> a la Luna',
                adStatRight: '🌌 Mundos Imaginarios <strong>50% cada 2.º</strong>',
                heroBadge: '🌙 3 lanzamientos gratis a la Luna',
                heroTitle: 'Escribe, sella y lanza<br>tu deseo al espacio',
                heroDesc: 'Escribe tu deseo a mano, séllalo con lacre dorado y lánzalo desde el buzón espacial. Mundos imaginarios al 50% cada 2 lanzamientos.',
                heroStartBtn: '✉️ Escribir postal',
                heroAdBtn: '🌍 Info global',
                heroReopenBtn: '🚀 Repetir lanzamiento',
                tickerLabel: '🔥 EN VIVO',
                tickerEmpty: '¡Sé el primero en lanzar una postal espacial! <strong>(3 gratis a la Luna)</strong>',
                step1: '1. Escribe tu deseo a mano en la postal',
                step2: '2. Cierra la solapa y sella tu deseo',
                step3: '3. Sello dorado listo · ¡Buzón espacial!',
                step4: '4. Dentro del buzón · Preparando despegue 🚀',
                step5: '5. ¡El buzón espacial despega entre estrellas! ✨',
                step6: '6. ¡Llegada segura al destino!',
                stepSubStart: 'Pulsa el botón para empezar cuando quieras',
                stepSubSeal: 'Sello de lacre dorado estampado',
                stepSubBox: 'Depositando postal en el buzón espacial',
                stepSubOrbit: 'Elevándose hacia la órbita cósmica',
                stepSubFly: ' en camino…',
                stepSubDone: 'Continuando con el siguiente lanzamiento…',
                sampleWishes: [
                    'Que toda mi familia tenga salud y felicidad…',
                    '¡Quiero lograr mi meta soñada este año!',
                    '¡Un deseo cálido hacia mi mundo imaginario!'
                ],
                samplePlanets: [
                    '🌕 Luna · Base Tranquilidad alcanzada!',
                    '🔴 Marte · Estación Olimpo alcanzada!',
                    '🪐 Júpiter · Órbita Europa alcanzada!',
                    '🌌 Mundo Imaginario · Borde alcanzado!'
                ],
                heroArchiveBtn: "📦 Archivo",
                chip1: "🌙 Luna $0.00 Gratis ×3",
                chip2: "🛰️ Rastreador Multidía",
                chip3: "🌌 50% en el 2.º Mundo",
                actPills: ["1 Escribir", "2 Sellar", "3 Lanzar", "4 Viaje", "5 Llegada"],
                actTags: ["ACT 1 / 5 · WRITING", "ACT 2 / 5 · SEALING", "ACT 3 / 5 · LAUNCH", "ACT 4 / 5 · DEEP-SPACE VOYAGE", "ACT 5 / 5 · WISH ARRIVED"],
                arrivedPill: "✨ Deseo Llegado · El Sueño Brilla",
                stepVoyage: "4. Viajando entre estrellas y planetas con anillos…",
                stepVoyageSub: "Tu deseo cruza la nebulosa hacia su destino",
                stepArrival: "5. ¡Llegada! Una luz dorada ilumina tu sueño ✨"
            },
            fr: {
                headerSubtitle: '3 lancements gratuits vers la Lune · Payant ($5.00+ min.) dès le 4e',
                archiveBtn: 'Archives',
                stage1Title: 'Cliquez sur la carte postale pour commencer',
                stage1Sub: 'Jusqu’à 3 lancements gratuits vers la Lune ; dès le 4e, explorez des planètes lointaines et des mondes imaginaires.',
                customWorldBtn: '🌌 Ajouter un monde imaginaire (-50% tous les 2)',
                feedbackBtn: '💡 Proposer une idée',
                adBadge: '🌍 GLOBAL LAUNCH · MONDE ENTIER',
                adTitle: 'Envoyez votre vœu partout<br>dans l’espace et l’imagination',
                adDesc: 'Écrivez, scellez et lancez votre carte dans la boîte spatiale.<br><strong class="text-amber-300">-50% un monde imaginaire sur deux !</strong>',
                adCta: 'Envoyer mon vœu 🚀',
                adClose: 'Fermer',
                adStatLeft: '🌙 <strong>3 lancements gratuits</strong> (Lune)',
                adStatRight: '🌌 Mondes Imaginaires <strong>-50% tous les 2</strong>',
                heroBadge: '🌙 3 lancements gratuits vers la Lune',
                heroTitle: 'Écrivez, scellez et lancez<br>votre vœu dans l’espace',
                heroDesc: 'Écrivez votre vœu à la main, scellez-le d’un sceau doré et lancez-le depuis la boîte spatiale. Mondes imaginaires à -50% tous les 2 lancements.',
                heroStartBtn: '✉️ Écrire un vœu',
                heroAdBtn: '🌍 Infos globales',
                heroReopenBtn: '🚀 Revoir le lancement',
                tickerLabel: '🔥 EN DIRECT',
                tickerEmpty: 'Soyez le premier à lancer une carte spatiale ! <strong>(3 gratuits vers la Lune)</strong>',
                step1: '1. Écrivez votre vœu à la main sur la carte',
                step2: '2. Rabattez l’enveloppe et scellez votre vœu',
                step3: '3. Sceau doré apposé · Boîte spatiale prête !',
                step4: '4. Glissée dans la boîte · Décollage proche 🚀',
                step5: '5. La boîte spatiale s’élance dans les étoiles ! ✨',
                step6: '6. Arrivée à destination réussie !',
                stepSubStart: 'Cliquez sur le bouton pour commencer',
                stepSubSeal: 'Sceau de cire dorée apposé',
                stepSubBox: 'Dépôt de la carte dans la boîte spatiale',
                stepSubOrbit: 'Ascension vers l’orbite cosmique',
                stepSubFly: ' en route…',
                stepSubDone: 'Prochain lancement en cours…',
                sampleWishes: [
                    'Que toute ma famille soit en bonne santé et heureuse…',
                    'Je veux réaliser mon objectif rêvé cette année !',
                    'Un vœu chaleureux vers mon monde imaginaire !'
                ],
                samplePlanets: [
                    '🌕 Lune · Base Tranquillité atteinte !',
                    '🔴 Mars · Station Olympe atteinte !',
                    '🪐 Jupiter · Orbite Europe atteinte !',
                    '🌌 Monde Imaginaire · Bord atteint !'
                ],
                heroArchiveBtn: "📦 Archives",
                chip1: "🌙 Lune $0.00 Gratuit ×3",
                chip2: "🛰️ Suivi Multi-Jours",
                chip3: "🌌 -50% au 2e Monde",
                actPills: ["1 Écrire", "2 Sceller", "3 Lancer", "4 Voyage", "5 Arrivée"],
                actTags: ["ACT 1 / 5 · WRITING", "ACT 2 / 5 · SEALING", "ACT 3 / 5 · LAUNCH", "ACT 4 / 5 · DEEP-SPACE VOYAGE", "ACT 5 / 5 · WISH ARRIVED"],
                arrivedPill: "✨ Vœu Arrivé · Le Rêve S’illumine",
                stepVoyage: "4. Traversée entre étoiles et planètes à anneaux…",
                stepVoyageSub: "Votre vœu glisse à travers la nébuleuse",
                stepArrival: "5. Arrivée ! Une lumière dorée illumine votre rêve ✨"
            }
        };

        let activeLangCode = 'en';
        let currentLang = 'en';
        let selectedWaxColor = 'burgundy';
        let isSealed = false;
        let voyageLoop = null;
        let isVoyaging = false;
        let daysPerSecond = 1;

        let currentPlanetIndex = -1;
        let totalPaidSoFar = 0;
        let activeWishId = null;
        let activeLegStart = { x: 28, y: 146, days: 0 };
        let activeLegTarget = null;
        let activeLegDays = 1;
        let activeLegElapsedDays = 0;
        let activeLegPaid = 0;

        const waxStyles = {
            burgundy: 'radial-gradient(circle at 30% 30%, #dc2626, #7f1d1d)',
            gold: 'radial-gradient(circle at 30% 30%, #fbbf24, #b45309)',
            forest: 'radial-gradient(circle at 30% 30%, #10b981, #064e3b)'
        };

        function detectBrowserLanguage() {
            const saved = localStorage.getItem(LANG_STORAGE_KEY);
            if (saved && I18N_DICT[saved]) return saved;

            const langs = Array.isArray(navigator.languages) && navigator.languages.length
                ? navigator.languages
                : [navigator.language || navigator.userLanguage || 'en'];

            for (const entry of langs) {
                const raw = String(entry || '').toLowerCase();
                if (raw.startsWith('ko')) return 'ko';
                if (raw.startsWith('ja')) return 'ja';
                if (raw.startsWith('zh')) return 'zh';
                if (raw.startsWith('es')) return 'es';
                if (raw.startsWith('fr')) return 'fr';
                if (raw.startsWith('en')) return 'en';
            }
            return 'en';
        }

        function setLanguage(lang) {
            const target = I18N_DICT[lang] ? lang : 'en';
            activeLangCode = target;
            localStorage.setItem(LANG_STORAGE_KEY, target);
            document.documentElement.lang = target;
            currentLang = target === 'ko' ? 'ko' : 'en';

            const t = I18N_DICT[target];
            const headerSel = document.getElementById('hp-lang-select');
            const heroSel = document.getElementById('hp-hero-lang-select');
            if (headerSel) headerSel.value = target;
            if (heroSel) heroSel.value = target;

            const setText = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };

            setText('headerSubtitle', t.headerSubtitle);
            setText('archiveBtnText', t.archiveBtn);
            setText('stage1Title', t.stage1Title);
            setText('stage1Sub', t.stage1Sub);

            setText('hp-ticker-label', t.tickerLabel);
            setText('hp-hero-badge', t.heroBadge);
            setText('hp-hero-title', '');
            const heroTitleEl = document.getElementById('hp-hero-title');
            if (heroTitleEl) heroTitleEl.innerHTML = t.heroTitle;
            setText('hp-hero-desc', t.heroDesc);
            setText('hp-start-now-btn', t.heroStartBtn);
            setText('hp-hero-ad-btn', t.heroAdBtn);
            setText('hp-hero-archive-btn', t.heroArchiveBtn);
            setText('hp-chip-1', t.chip1);
            setText('hp-chip-2', t.chip2);
            setText('hp-chip-3', t.chip3);
            setText('hp-wish-arrived-pill', t.arrivedPill);
            if (Array.isArray(t.actPills)) {
                t.actPills.forEach((lbl, idx) => setText(`hp-act-btn-${idx}`, lbl));
            }
            setText('hp-floating-reopen', t.heroReopenBtn);

            const customBtn = document.querySelector('button[onclick="openCustomWorldModal()"]');
            if (customBtn) customBtn.innerText = t.customWorldBtn;
            const fbBtn = document.querySelector('button[onclick="openFeedbackModal()"]');
            if (fbBtn) fbBtn.innerText = t.feedbackBtn;

            const adModal = document.getElementById('hp-global-ad-modal');
            if (adModal) {
                const badge = adModal.querySelector('div.inline-block');
                const h3 = adModal.querySelector('h3');
                const p = adModal.querySelector('p');
                const statLeft = document.getElementById('hp-ad-badge-left');
                const statRight = document.getElementById('hp-ad-badge-right');
                const cta = adModal.querySelector('button[onclick="closeGlobalAd(true)"]');
                const cls = document.getElementById('hp-ad-close-btn');
                if (badge) badge.innerText = t.adBadge;
                if (h3) h3.innerHTML = t.adTitle;
                if (p) p.innerHTML = t.adDesc;
                if (statLeft) statLeft.innerHTML = t.adStatLeft;
                if (statRight) statRight.innerHTML = t.adStatRight;
                if (cta) cta.innerText = t.adCta;
                if (cls) cls.innerText = t.adClose;
            }

            const isKo = target === 'ko';
            setText('footerSupportLink', isKo ? '고객지원 / 제안' : 'Support / Feedback');
            setText('footerTermsLink', isKo ? '이용약관' : 'Terms');
            setText('footerPrivacyLink', isKo ? '개인정보처리방침' : 'Privacy');
            setText('footerRefundLink', isKo ? '환불정책' : 'Refund');
            const footerMetaEl = document.getElementById('footerLegalMeta');
            if (footerMetaEl) {
                footerMetaEl.innerHTML = isKo
                    ? 'WISH-POSTCARD UNIVERSALEON 운영팀 · <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a>'
                    : 'WISH-POSTCARD UNIVERSALEON Team · <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a>';
            }
            setText('footerCollabLink', isKo ? '제휴·협업' : 'Collaboration');
            setText('gatewayStatusText', isKo ? '서버 결제 연동: POST /api/create-payment' : 'Server-side Checkout: POST /api/create-payment');

            if (typeof window.onShowcaseLanguageChanged === 'function') {
                window.onShowcaseLanguageChanged(target);
            }

            renderMoonQuotaBadges();
            renderPlanetDropdownAndMap();
            updatePlanetPricingUI();
            renderPublicWishers();
            if (!document.getElementById('archiveModal').classList.contains('hidden')) {
                openArchiveModal();
            }
        }

        function getCustomWorldUsedCount() {
            const n = Number(localStorage.getItem(CUSTOM_WORLD_COUNT_KEY) || '0');
            return Number.isFinite(n) && n >= 0 ? n : 0;
        }

        function isNextCustomWorldHalfPrice() {
            return (getCustomWorldUsedCount() + 1) % 2 === 0;
        }

        function openCustomWorldModal() {
            const modal = document.getElementById('customWorldModal');
            const title = document.getElementById('customWorldModalTitle');
            const desc = document.getElementById('customWorldModalDesc');
            const input = document.getElementById('customWorldNameInput');
            const cancelBtn = document.getElementById('customWorldCancelBtn');
            const submitBtn = document.getElementById('customWorldSubmitBtn');
            if (!modal || !input) return;

            const halfOff = isNextCustomWorldHalfPrice();
            const isKo = activeLangCode === 'ko';
            if (title) title.innerText = isKo ? '🌌 상상의 세계 추가' : '🌌 Add Custom World';
            if (desc) {
                desc.innerText = isKo
                    ? (halfOff
                        ? '이번 상상의 세계는 2회차 혜택으로 [50% 할인]이 자동 적용됩니다!'
                        : '원하는 세계·상상의 세계 이름을 입력하세요. (가장 먼 행성 요금 기준 / 다음 2회차 50% 할인)')
                    : (halfOff
                        ? '50% OFF applies automatically to this 2nd Custom World!'
                        : 'Enter your imagined world name. (Farthest tier pricing / 50% off every 2nd launch)');
            }
            input.placeholder = isKo ? '예: 2050년 미래의 서울, 엘프의 숲, 평행우주' : 'e.g., Future Seoul 2050, Parallel Universe';
            input.value = '';
            if (cancelBtn) cancelBtn.innerText = isKo ? '취소' : 'Cancel';
            if (submitBtn) submitBtn.innerText = isKo ? '추가하기' : 'Add World';
            modal.classList.remove('hidden');
            setTimeout(() => input.focus(), 50);
        }

        function closeCustomWorldModal() {
            const modal = document.getElementById('customWorldModal');
            if (modal) modal.classList.add('hidden');
        }

        function submitCustomWorldModal() {
            const input = document.getElementById('customWorldNameInput');
            const worldName = input ? input.value.trim() : '';
            if (!worldName) {
                showToast(activeLangCode === 'ko' ? '목적지 이름을 입력해주세요.' : 'Please enter a world name.');
                if (input) input.focus();
                return;
            }

            const halfOff = isNextCustomWorldHalfPrice();
            const farthest = PLANET_DESTINATIONS[9];
            const newId = PLANET_DESTINATIONS.length;
            PLANET_DESTINATIONS.push({
                id: newId,
                steps: farthest.steps,
                nameEn: `Custom World · ${worldName}`,
                nameKo: `상상의 세계 · ${worldName}`,
                days: farthest.days,
                distanceLabel: 'IMAGINATION ∞',
                x: 472,
                y: 16,
                isCustomWorld: true
            });

            closeCustomWorldModal();
            showToast(activeLangCode === 'ko'
                ? (halfOff
                    ? `🎉 '${worldName}' 목적지 추가 완료! 50% 할인 적용 대상입니다.`
                    : `🌌 '${worldName}' 목적지 추가 완료! (다음 상상의 세계는 50% 할인)`)
                : (halfOff
                    ? `🎉 '${worldName}' added! 50% discount applied.`
                    : `🌌 '${worldName}' added! (Next custom world is 50% off)`));

            const sel = document.getElementById('planetSelect');
            if (sel) {
                renderPlanetDropdownAndMap();
                sel.value = String(newId);
                updatePlanetPricingUI();
            }
        }

        function openFeedbackModal() {
            const modal = document.getElementById('feedbackModal');
            const title = document.getElementById('feedbackModalTitle');
            const desc = document.getElementById('feedbackModalDesc');
            const senderInput = document.getElementById('feedbackSenderInput');
            const msgInput = document.getElementById('feedbackMessageInput');
            const contactMeta = document.getElementById('feedbackContactMeta');
            const cancelBtn = document.getElementById('feedbackCancelBtn');
            const submitBtn = document.getElementById('feedbackSubmitBtn');
            if (!modal || !msgInput) return;

            const isKo = activeLangCode === 'ko';
            if (title) title.innerText = isKo ? '💡 고객지원 · 개선/목적지 제안' : '💡 Support & Feedback';
            if (desc) {
                desc.innerText = isKo
                    ? 'WISH-POSTCARD UNIVERSALEON에 추가하고 싶은 기능, 화면, 또는 새로운 목적지(상상의 세계)를 적어주세요.'
                    : 'Tell us what features, visuals, or new destination worlds you want in WISH-POSTCARD UNIVERSALEON.';
            }
            if (senderInput) {
                senderInput.placeholder = isKo ? '이름 또는 닉네임 (선택)' : 'Name / Nickname (optional)';
                senderInput.value = document.getElementById('senderInput')?.value?.trim() || '';
            }
            msgInput.placeholder = isKo ? '의견이나 문의 내용을 입력해주세요.' : 'Write your suggestion or support inquiry...';
            msgInput.value = '';
            if (contactMeta) {
                contactMeta.innerHTML = isKo
                    ? '직접 문의: WISH-POSTCARD UNIVERSALEON 운영팀 · <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a>'
                    : 'Direct Contact: WISH-POSTCARD UNIVERSALEON Team · <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a>';
            }
            if (cancelBtn) cancelBtn.innerText = isKo ? '취소' : 'Cancel';
            if (submitBtn) submitBtn.innerText = isKo ? '보내기' : 'Submit';
            modal.classList.remove('hidden');
            setTimeout(() => msgInput.focus(), 50);
        }

        function closeFeedbackModal() {
            const modal = document.getElementById('feedbackModal');
            if (modal) modal.classList.add('hidden');
        }

        async function submitFeedbackModal() {
            const msgInput = document.getElementById('feedbackMessageInput');
            const senderInput = document.getElementById('feedbackSenderInput');
            const msg = msgInput ? msgInput.value.trim() : '';
            if (!msg) {
                showToast(activeLangCode === 'ko' ? '내용을 입력해주세요.' : 'Please enter a message.');
                if (msgInput) msgInput.focus();
                return;
            }
            const sender = (senderInput && senderInput.value.trim()) || document.getElementById('senderInput')?.value?.trim() || 'Guest';
            const record = { sender_name: sender, suggestion: msg, created_at: new Date().toISOString() };

            const prev = JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY) || '[]');
            prev.unshift(record);
            localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(prev));

            try {
                await fetch(`${SUPABASE_URL}/rest/v1/feedback`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'apikey': SUPABASE_PUBLISHABLE_KEY,
                        'Authorization': `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
                        'Prefer': 'return=minimal'
                    },
                    body: JSON.stringify(record)
                });
            } catch (_) {}

            closeFeedbackModal();
            showToast(activeLangCode === 'ko'
                ? '소중한 의견이 접수되었습니다! 다음 업데이트 검토에 반영할게요 🙏'
                : 'Thanks! Your feedback has been saved 🙏');
        }

        function openPolicyModal(tab) {
            const modal = document.getElementById('policyModal');
            const title = document.getElementById('policyModalTitle');
            const body = document.getElementById('policyModalBody');
            const closeBtn = document.getElementById('policyCloseBtn');
            const tabs = {
                terms: document.getElementById('policyTabTerms'),
                privacy: document.getElementById('policyTabPrivacy'),
                refund: document.getElementById('policyTabRefund')
            };
            if (!modal || !body) return;

            const isKo = activeLangCode === 'ko';
            const activeTab = tabs[tab] ? tab : 'terms';

            if (tabs.terms) tabs.terms.innerText = isKo ? '이용약관' : 'Terms';
            if (tabs.privacy) tabs.privacy.innerText = isKo ? '개인정보처리방침' : 'Privacy';
            if (tabs.refund) tabs.refund.innerText = isKo ? '환불정책' : 'Refund';
            if (closeBtn) closeBtn.innerText = isKo ? '닫기' : 'Close';

            Object.entries(tabs).forEach(([k, el]) => {
                if (!el) return;
                el.className = k === activeTab
                    ? 'px-3 py-1 rounded-lg text-xs font-semibold bg-amber-500 text-stone-950 cursor-pointer'
                    : 'px-3 py-1 rounded-lg text-xs font-semibold bg-stone-800 text-amber-100 cursor-pointer';
            });

            if (activeTab === 'terms') {
                if (title) title.innerText = isKo ? '이용약관 · WISH-POSTCARD UNIVERSALEON' : 'Terms of Service · WISH-POSTCARD UNIVERSALEON';
                body.innerHTML = isKo
                    ? `<p>WISH-POSTCARD UNIVERSALEON은 온라인에서 소망 엽서를 작성하고 가상의 우주 항행을 체험하는 디지털 엔터테인먼트 서비스입니다.</p>
                       <p>• 첫 방문자에게 달 목적지 무료 발사 3회가 제공되며, 이후 추가 발사 및 상위 목적지는 최소 $5.00 USD 이상의 유료 결제로 이용됩니다.</p>
                       <p>• 불법·유해·타인의 권리를 침해하는 공개 소원 게시물은 사전 통보 없이 비공개 또는 삭제될 수 있습니다.</p>
                       <p>• 운영팀: WISH-POSTCARD UNIVERSALEON 운영팀<br>• 고객지원 이메일: <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a></p>`
                    : `<p>WISH-POSTCARD UNIVERSALEON is a digital wish-postcard and simulated cosmic voyage experience.</p>
                       <p>• Newcomers receive up to 3 free Moon launches; additional launches and deeper destinations start at $5.00 USD via NOWPayments.</p>
                       <p>• Public wishes containing unlawful, harmful, or infringing content may be hidden or removed without notice.</p>
                       <p>• Team: WISH-POSTCARD UNIVERSALEON Team<br>• Support Email: <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a></p>`;
            } else if (activeTab === 'privacy') {
                if (title) title.innerText = isKo ? '개인정보처리방침 · WISH-POSTCARD UNIVERSALEON' : 'Privacy Policy · WISH-POSTCARD UNIVERSALEON';
                body.innerHTML = isKo
                    ? `<p>WISH-POSTCARD UNIVERSALEON은 서비스 제공에 필요한 최소한의 정보만 처리합니다.</p>
                       <p>• 브라우저 저장소(localStorage): 언어 설정, 무료 이용 횟수, 임시 엽서 보관함 데이터.</p>
                       <p>• 공개/비공개 엽서 기록: 사용자가 입력한 발신자/수신자 표기명, 소원 내용, 선택 목적지, 결제 상태 정보.</p>
                       <p>• 암호화폐 결제는 외부 결제 게이트웨이(NOWPayments)에서 처리되며, 서비스는 지갑 개인키나 결제 자격 정보를 저장하지 않습니다.</p>
                       <p>• 개인정보 문의: <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a> · WISH-POSTCARD UNIVERSALEON 운영팀</p>`
                    : `<p>WISH-POSTCARD UNIVERSALEON processes only the minimum data needed to operate the service.</p>
                       <p>• Browser storage (localStorage): language preference, free launch counter, and your saved postcard archive.</p>
                       <p>• Postcard records: display names, wish text, selected destination, visibility, and payment status.</p>
                       <p>• Crypto payments are processed by NOWPayments; this site does not store wallet keys or payment credentials.</p>
                       <p>• Privacy inquiries: <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a> · WISH-POSTCARD UNIVERSALEON Team</p>`;
            } else {
                if (title) title.innerText = isKo ? '환불정책 · WISH-POSTCARD UNIVERSALEON' : 'Refund Policy · WISH-POSTCARD UNIVERSALEON';
                body.innerHTML = isKo
                    ? `<p>WISH-POSTCARD UNIVERSALEON은 디지털 즉시 제공 서비스 특성을 고려하여 아래 기준으로 환불을 검토합니다.</p>
                       <p>• 달 무료 발사(1~3회)는 별도 결제 없이 제공되므로 환불 대상이 아닙니다.</p>
                       <p>• 유료 항행 결제 후 네트워크 오류 또는 중복 결제가 발생한 경우, 주문번호와 결제 내역을 첨부해 문의해 주세요.</p>
                       <p>• 환불 문의 이메일: <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a><br>• 운영팀: WISH-POSTCARD UNIVERSALEON 운영팀</p>`
                    : `<p>Because WISH-POSTCARD UNIVERSALEON provides instant digital experiences, refunds are reviewed under the guidelines below.</p>
                       <p>• Free Moon launches (1–3) involve no charge and are not eligible for refunds.</p>
                       <p>• For duplicate charges or payment gateway errors, please contact support with your order ID and transaction reference.</p>
                       <p>• Refund Support: <a href="mailto:wishpostcard.support@gmail.com" class="text-amber-300 underline decoration-amber-300/40 underline-offset-2 hover:text-amber-200">wishpostcard.support@gmail.com</a><br>• Team: WISH-POSTCARD UNIVERSALEON Team</p>`;
            }

            modal.classList.remove('hidden');
        }

        function closePolicyModal() {
            const modal = document.getElementById('policyModal');
            if (modal) modal.classList.add('hidden');
        }

        function openArchiveFromShowcase() {
            const modal = document.getElementById('hp-global-ad-modal');
            if (modal) modal.classList.add('hidden');
            if (typeof window.dismissShowcaseOverlay === 'function') {
                window.dismissShowcaseOverlay(false);
            }
            openArchiveModal();
        }

        function openGlobalAd() {
            const modal = document.getElementById('hp-global-ad-modal');
            if (modal) modal.classList.remove('hidden');
        }

        function closeGlobalAd(startNow) {
            const modal = document.getElementById('hp-global-ad-modal');
            if (modal) modal.classList.add('hidden');
            if (typeof window.dismissShowcaseOverlay === 'function') {
                window.dismissShowcaseOverlay(Boolean(startNow));
            } else {
                const showcase = document.getElementById('hp-hero-showcase');
                const reopenBtn = document.getElementById('hp-floating-reopen');
                if (showcase) showcase.classList.add('hidden');
                if (reopenBtn) reopenBtn.classList.add('visible');
                if (startNow) showStage(2);
            }
        }

        async function savePostcardToSupabase(payload) {
            try {
                const res = await fetch(`${SUPABASE_URL}/rest/v1/postcards`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'apikey': SUPABASE_PUBLISHABLE_KEY,
                        'Authorization': `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
                        'Prefer': 'return=minimal'
                    },
                    body: JSON.stringify(payload)
                });
                if (res.ok && typeof window.refreshLiveTicker === 'function') {
                    window.refreshLiveTicker();
                }
            } catch (err) {
                console.warn('Supabase save warning:', err);
            }
        }

        async function fetchRecentPublicPostcards() {
            try {
                const url = `${SUPABASE_URL}/rest/v1/postcards?visibility=eq.public&select=sender_name,planet_name,fee_label,created_at&order=created_at.desc&limit=10`;
                const res = await fetch(url, {
                    headers: {
                        'apikey': SUPABASE_PUBLISHABLE_KEY,
                        'Authorization': `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
                    }
                });
                if (!res.ok) return [];
                const rows = await res.json();
                return Array.isArray(rows) ? rows : [];
            } catch (err) {
                console.warn('Supabase fetch warning:', err);
                return [];
            }
        }

        function formatRelativeTime(isoStr) {
            if (!isoStr) return 'just now';
            const diffSec = Math.max(0, Math.floor((Date.now() - new Date(isoStr).getTime()) / 1000));
            if (diffSec < 60) return activeLangCode === 'ko' ? '방금 전' : 'just now';
            if (diffSec < 3600) {
                const m = Math.floor(diffSec / 60);
                return activeLangCode === 'ko' ? `${m}분 전` : `${m}m ago`;
            }
            if (diffSec < 86400) {
                const h = Math.floor(diffSec / 3600);
                return activeLangCode === 'ko' ? `${h}시간 전` : `${h}h ago`;
            }
            const d = Math.floor(diffSec / 86400);
            return activeLangCode === 'ko' ? `${d}일 전` : `${d}d ago`;
        }

        function getMoonFreeUsed() {
            const val = Number(localStorage.getItem(MOON_FREE_COUNT_KEY) || '0');
            return Number.isFinite(val) && val >= 0 ? val : 0;
        }

        function getMoonFreeRemaining() {
            return Math.max(0, FREE_MOON_LIMIT - getMoonFreeUsed());
        }

        function renderMoonQuotaBadges() {
            const rem = getMoonFreeRemaining();
            const badge = document.getElementById('moonQuotaBadge');
            const mini = document.getElementById('quotaStatusMini');
            const banner = document.getElementById('freeOfferBannerBadge');
            const stamp = document.getElementById('postcardFreeStampLabel');
            const sub = document.getElementById('stage1Sub');

            const quotaText = currentLang === 'en'
                ? `Moon Free Left: ${rem}/${FREE_MOON_LIMIT}`
                : `3회 무료 제공 · 달 무료 남은 횟수: ${rem}/${FREE_MOON_LIMIT}`;

            if (badge) {
                badge.innerText = quotaText;
                badge.className = rem > 0
                    ? 'px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/35 text-emerald-200 text-[11px] font-mono'
                    : 'px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-300/35 text-amber-200 text-[11px] font-mono';
            }
            if (mini) mini.innerText = quotaText;

            if (banner) {
                banner.innerHTML = currentLang === 'en'
                    ? `<i class="fa-solid fa-gift text-emerald-300 mr-1"></i>Up to 3 Free Moon Launches Included! (${rem}/${FREE_MOON_LIMIT} left)`
                    : `<i class="fa-solid fa-gift text-emerald-300 mr-1"></i>첫 방문자 달 3회까지 무료 제공! (${rem}/${FREE_MOON_LIMIT}회 남음 · 4번째부터 $${MIN_PAYMENT_USD.toFixed(2)}+ 유료)`;
            }

            if (stamp) {
                stamp.innerText = rem > 0
                    ? (currentLang === 'en' ? `${rem} FREE` : `${rem}회 무료`)
                    : (currentLang === 'en' ? 'PAID' : '유료 전환');
            }

            if (sub && I18N_DICT[activeLangCode]) {
                sub.innerText = I18N_DICT[activeLangCode].stage1Sub;
            }
        }



        function calculateTaperedPricing(steps) {
            let multiplier = 1.0;
            let lastStepRate = 0.03;

            for (let s = 1; s <= steps; s++) {
                const growthPct = (multiplier - 1) * 100;
                if (growthPct < 50) lastStepRate = 0.03;
                else if (growthPct < 100) lastStepRate = 0.02;
                else lastStepRate = 0.01;
                multiplier *= (1 + lastStepRate);
            }

            const adjustedBase = BASE_FEE_USD * multiplier;
            const fullTotalWithNetwork = adjustedBase * (1 + NETWORK_FEE_RATE);
            const growthPercent = ((multiplier - 1) * 100).toFixed(1);

            return {
                adjustedBase: Number(adjustedBase.toFixed(2)),
                fullTotal: Number(fullTotalWithNetwork.toFixed(2)),
                growthPercent,
                bracketLabel: steps === 0 ? 'Base ($5.00)' : `+${Math.round(lastStepRate * 100)}% / step`
            };
        }

        function getEffectiveLegDue(planet) {
            if (planet && planet.isCustomWorld) {
                const pricing = calculateTaperedPricing(PLANET_DESTINATIONS[9].steps);
                const halfOff = isNextCustomWorldHalfPrice();
                const rawTotal = halfOff ? pricing.fullTotal * 0.5 : pricing.fullTotal;
                const due = Math.max(MIN_PAYMENT_USD, Number(rawTotal.toFixed(2)));
                return {
                    isFreeMoon: false,
                    isHalfOffCustom: halfOff,
                    due,
                    pricing: {
                        ...pricing,
                        fullTotal: Number(rawTotal.toFixed(2)),
                        bracketLabel: halfOff ? '50% OFF (2nd)' : 'Farthest Tier'
                    }
                };
            }

            const pricing = calculateTaperedPricing(planet.steps);
            if (planet.id === 0 && getMoonFreeRemaining() > 0) {
                return { isFreeMoon: true, due: 0, pricing };
            }
            const rawDiff = Math.max(MIN_PAYMENT_USD, Number((pricing.fullTotal - totalPaidSoFar).toFixed(2)));
            return { isFreeMoon: false, due: rawDiff, pricing };
        }

        function showToast(msg) {
            const toast = document.getElementById('toastMessage');
            document.getElementById('toastText').innerText = msg;
            toast.classList.remove('opacity-0');
            toast.classList.add('opacity-100');
            clearTimeout(window._toastT);
            window._toastT = setTimeout(() => {
                toast.classList.remove('opacity-100');
                toast.classList.add('opacity-0');
            }, 2600);
        }

        function showStage(stepNum) {
            [1, 2, 3, 4].forEach(n => {
                document.getElementById(`stage-${n}`).classList.toggle('hidden', n !== stepNum);
                const badge = document.getElementById(`step-${n}-badge`);
                badge.classList.toggle('opacity-50', n > stepNum);
            });
        }

        function handleClickStartPostcard() {
            showStage(2);
        }

        function setPaperTheme(themeKey) {
            const themeMap = {
                hanji:     { bg: '#fdf8ef', color: '#292524' },
                starlight: { bg: '#0f172a', color: '#e2e8f0' },
                blossom:   { bg: '#fff1f2', color: '#4c0519' }
            };
            const face = document.getElementById('postcardBackFace');
            if (!face || !themeMap[themeKey]) return;
            face.style.backgroundColor = themeMap[themeKey].bg;
            face.style.color = themeMap[themeKey].color;
            document.querySelectorAll('.theme-btn').forEach(btn => {
                const active = btn.dataset.theme === themeKey;
                btn.classList.toggle('ring-2', active);
                btn.classList.toggle('ring-amber-400', active);
            });
        }

        function changePostcardFont(fontClass) {
            ['wishTextarea', 'recipientInput', 'senderInput'].forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                el.classList.remove('font-serif-editorial', 'font-script');
                el.classList.add(fontClass);
            });
        }

        function updateCharCount() {
            const ta = document.getElementById('wishTextarea');
            const cc = document.getElementById('charCount');
            if (ta && cc) cc.innerText = `${ta.value.length} / 250`;
        }

        function flipPostcard() {
            const card = document.getElementById('postcardCard');
            if (card) card.classList.toggle('is-flipped');
        }

        function clearDraftFields() {
            ['recipientInput', 'wishTextarea', 'senderInput'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            updateCharCount();
        }

        function cancelAndResetAll() {
            stopVoyageLoop();
            isVoyaging = false;
            isSealed = false;
            currentPlanetIndex = -1;
            totalPaidSoFar = 0;
            activeWishId = null;
            clearDraftFields();
            document.getElementById('waxSealStamp').classList.remove('stamped');
            renderMoonQuotaBadges();
            showStage(1);
            showToast(currentLang === 'en' ? 'Cancelled and returned to wish postcard.' : '취소하고 처음 엽서 화면으로 돌아갔습니다.');
        }

        function proceedToSeal() {
            const wish = document.getElementById('wishTextarea').value.trim();
            if (!wish) {
                showToast(currentLang === 'en' ? 'Please write a wish first.' : '소원 내용을 먼저 적어주세요.');
                document.getElementById('wishTextarea').focus();
                return;
            }
            const toVal = document.getElementById('recipientInput').value.trim() || 'Cosmic Traveler';
            const fromVal = document.getElementById('senderInput').value.trim() || 'Sender';

            document.getElementById('miniCardTo').innerText = `To. ${toVal}`;
            document.getElementById('miniCardPreview').innerText = `"${wish}"`;
            document.getElementById('miniCardFrom').innerText = `From. ${fromVal}`;

            isSealed = false;
            document.getElementById('waxSealStamp').classList.remove('stamped');
            document.getElementById('sealingEnvelope').classList.add('open');

            const btn = document.getElementById('goToVoyageBtn');
            btn.disabled = true;
            btn.className = 'px-6 py-3 rounded-full bg-stone-700 text-stone-400 font-bold text-sm transition cursor-not-allowed';

            showStage(3);
        }

        function selectWaxColor(colorKey) {
            selectedWaxColor = colorKey;
            document.getElementById('waxSealStamp').style.background = waxStyles[colorKey];
        }

        function stampWaxSeal() {
            document.getElementById('sealingEnvelope').classList.remove('open');
            const seal = document.getElementById('waxSealStamp');
            seal.style.background = waxStyles[selectedWaxColor];
            setTimeout(() => {
                seal.classList.add('stamped');
                isSealed = true;
                const btn = document.getElementById('goToVoyageBtn');
                btn.disabled = false;
                btn.className = 'px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-bold text-sm transition shadow-lg cursor-pointer';
            }, 350);
        }

        function backToEditWish() { showStage(2); }

        function backToSealStep() {
            stopVoyageLoop();
            isVoyaging = false;
            showStage(3);
        }

        function setTimeSpeed(speed) {
            daysPerSecond = speed;
            document.querySelectorAll('.speed-btn').forEach(btn => {
                const active = Number(btn.dataset.speed) === speed;
                btn.className = active
                    ? 'speed-btn px-2 py-0.5 rounded bg-amber-500 text-stone-950 font-bold'
                    : 'speed-btn px-2 py-0.5 rounded bg-slate-800 text-indigo-100';
            });
        }

        function renderPlanetDropdownAndMap() {
            const select = document.getElementById('planetSelect');
            const quickList = document.getElementById('planetQuickList');
            const selectedId = Number(select.value || '0');

            select.innerHTML = PLANET_DESTINATIONS.map(p => {
                const eff = getEffectiveLegDue(p);
                const pName = currentLang === 'en' ? p.nameEn : p.nameKo;
                const priceText = eff.isFreeMoon
                    ? (currentLang === 'en' ? `FREE (${getMoonFreeRemaining()}/3 left)` : `무료 (${getMoonFreeRemaining()}/3회 남음)`)
                    : `$${eff.due.toFixed(2)} USDT${eff.isHalfOffCustom ? ' (50% OFF)' : ''}`;
                return `<option value="${p.id}">${pName} (${p.days}d · ${p.distanceLabel} · ${priceText})</option>`;
            }).join('');

            if (selectedId >= 0 && selectedId < PLANET_DESTINATIONS.length) {
                select.value = String(selectedId);
            }

            const activeTargetId = Number(select.value);
            quickList.innerHTML = PLANET_DESTINATIONS.map(p => {
                const eff = getEffectiveLegDue(p);
                const pName = currentLang === 'en' ? p.nameEn : p.nameKo;
                const isSelected = p.id === activeTargetId;
                const badge = eff.isFreeMoon
                    ? (currentLang === 'en' ? 'FREE' : '무료')
                    : `$${eff.due.toFixed(2)}${eff.isHalfOffCustom ? '·50%' : ''}`;

                return `
                    <button type="button" onclick="selectPlanetFromMap(${p.id})"
                        class="w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] flex items-center justify-between transition ${
                            isSelected
                                ? 'bg-amber-500/25 border border-amber-400/60 text-amber-100 font-semibold'
                                : 'bg-stone-800/70 hover:bg-stone-700/80 text-amber-100/80'
                        }">
                        <span class="truncate pr-2">${p.id + 1}. ${pName} (${p.days}d)</span>
                        <span class="font-mono shrink-0 ${eff.isFreeMoon ? 'text-emerald-300' : 'text-amber-300'}">${badge}</span>
                    </button>
                `;
            }).join('');

            const nodesLayer = document.getElementById('planetNodesLayer');
            nodesLayer.innerHTML = PLANET_DESTINATIONS.map(p => {
                const isVisited = p.id <= currentPlanetIndex;
                const fill = isVisited ? '#34d399' : '#fb7185';
                const shortLabel = (currentLang === 'en' ? p.nameEn : p.nameKo).split('·')[0].trim();
                const labelY = p.id % 2 === 0 ? p.y + 14 : p.y - 8;
                return `
                    <g class="cursor-pointer" onclick="selectPlanetFromMap(${p.id})">
                        <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="${fill}" stroke="#0f172a" stroke-width="1.5"/>
                        <text x="${p.x - 14}" y="${labelY}" fill="#e2e8f0" font-size="8">${shortLabel}</text>
                    </g>
                `;
            }).join('');
        }

        function selectPlanetFromMap(planetId) {
            document.getElementById('planetSelect').value = String(planetId);
            renderPlanetDropdownAndMap();
            updatePlanetPricingUI();
        }

        function updatePlanetPricingUI() {
            const targetId = Number(document.getElementById('planetSelect').value);
            const planet = PLANET_DESTINATIONS[targetId];
            if (!planet) return;

            const eff = getEffectiveLegDue(planet);
            const legDays = (currentPlanetIndex >= 0 && targetId > currentPlanetIndex)
                ? Math.max(1, planet.days - PLANET_DESTINATIONS[currentPlanetIndex].days)
                : planet.days;

            const badgeEl = document.getElementById('voyageModeBadge');
            const ruleEl = document.getElementById('metricRateBracket');
            const payableEl = document.getElementById('payableNowDisplay');
            const launchBtnText = document.getElementById('launchVoyageBtnText');

            if (eff.isFreeMoon) {
                badgeEl.innerText = currentLang === 'en'
                    ? `FREE MOON (${getMoonFreeRemaining()}/3 LEFT)`
                    : `달 무료 제공 (${getMoonFreeRemaining()}/3회 남음)`;
                badgeEl.className = 'px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold';
                ruleEl.innerText = currentLang === 'en' ? 'Free (1–3)' : '무료(1~3회)';
                payableEl.innerText = currentLang === 'en' ? '$0.00 (Free)' : '$0.00 (무료)';
                payableEl.className = 'font-mono text-emerald-300';
                launchBtnText.innerText = currentLang === 'en' ? 'Launch Free to Moon' : '달 무료 발송 시작';
            } else {
                const usedCount = getMoonFreeUsed();
                badgeEl.innerText = eff.isHalfOffCustom
                    ? '50% OFF CUSTOM WORLD'
                    : (planet.id === 0
                        ? (currentLang === 'en' ? `PAID MOON (#${usedCount + 1})` : `유료 달 신청 (${usedCount + 1}번째)`)
                        : (currentLang === 'en' ? 'PAID VOYAGE' : '유료 항행 결제'));
                badgeEl.className = 'px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold';
                ruleEl.innerText = eff.pricing.bracketLabel;
                payableEl.innerText = `$${eff.due.toFixed(2)} USDT`;
                payableEl.className = 'font-mono text-amber-300';
                launchBtnText.innerText = currentLang === 'en' ? 'Pay via NOWPayments & Go' : 'NOWPayments 결제 및 이동';
            }

            document.getElementById('metricDays').innerText = currentLang === 'en'
                ? `${legDays} Days`
                : `${legDays}일 소요`;
            document.getElementById('metricDepth').innerText = planet.distanceLabel;

            if (eff.isFreeMoon) {
                document.getElementById('growthPctDisplay').innerText = '+0.0%';
                document.getElementById('adjustedBaseDisplay').innerText = currentLang === 'en' ? '$0.00 (Free)' : '$0.00 (무료)';
                document.getElementById('fullRouteTotalDisplay').innerText = currentLang === 'en' ? '$0.00 (Free)' : '$0.00 (무료)';
            } else {
                document.getElementById('growthPctDisplay').innerText = `+${eff.pricing.growthPercent}%`;
                document.getElementById('adjustedBaseDisplay').innerText = `$${eff.pricing.adjustedBase.toFixed(2)} USD`;
                document.getElementById('fullRouteTotalDisplay').innerText = `$${eff.pricing.fullTotal.toFixed(2)} USDT`;
            }

            const paidRow = document.getElementById('alreadyPaidRow');
            if (totalPaidSoFar > 0 && !eff.isFreeMoon && !planet.isCustomWorld) {
                paidRow.classList.remove('hidden');
                document.getElementById('alreadyPaidDisplay').innerText = `-$${totalPaidSoFar.toFixed(2)} USDT`;
                document.getElementById('payableLabel').innerText = currentLang === 'en'
                    ? `Due Now ($${MIN_PAYMENT_USD.toFixed(2)} Min)`
                    : `결제 금액 (최소 $${MIN_PAYMENT_USD.toFixed(2)})`;
            } else {
                paidRow.classList.add('hidden');
                document.getElementById('payableLabel').innerText = currentLang === 'en'
                    ? `Amount Due Now ($${MIN_PAYMENT_USD.toFixed(2)} Min)`
                    : `결제할 금액 (최소 $${MIN_PAYMENT_USD.toFixed(2)})`;
            }

            if (!isVoyaging) {
                document.getElementById('liveDayClock').innerText = `Day 0.0 / ${legDays}.0`;
            }
        }

        function proceedToVoyageSetup() {
            if (!isSealed) return;
            stopVoyageLoop();
            isVoyaging = false;
            currentPlanetIndex = -1;
            totalPaidSoFar = 0;
            activeWishId = Date.now();
            activeLegStart = { x: 28, y: 146, days: 0 };

            document.getElementById('nextPlanetPromptBox').classList.add('hidden');
            document.getElementById('voyageProgressBar').style.width = '0%';
            const dot = document.getElementById('wishBeaconDot');
            const tag = document.getElementById('myBeaconTag');
            dot.setAttribute('cx', '28');
            dot.setAttribute('cy', '146');
            tag.setAttribute('x', '36');
            tag.setAttribute('y', '142');

            renderMoonQuotaBadges();
            renderPlanetDropdownAndMap();
            updatePlanetPricingUI();
            renderPublicWishers();
            showStage(4);
        }

        async function requestPaymentAndLaunch() {
            const targetId = Number(document.getElementById('planetSelect').value);
            const destPlanet = PLANET_DESTINATIONS[targetId];
            if (!destPlanet) return;

            const eff = getEffectiveLegDue(destPlanet);
            const legDays = (currentPlanetIndex >= 0 && targetId > currentPlanetIndex)
                ? Math.max(1, destPlanet.days - PLANET_DESTINATIONS[currentPlanetIndex].days)
                : destPlanet.days;

            const senderName = document.getElementById('senderInput').value.trim() || 'Traveler';
            const recipientName = document.getElementById('recipientInput').value.trim() || 'Cosmic Traveler';
            const wishText = document.getElementById('wishTextarea').value.trim();
            const visibility = document.getElementById('visibilitySelect').value || 'public';
            const planetName = currentLang === 'en' ? destPlanet.nameEn : destPlanet.nameKo;
            let paymentId = null;

            if (eff.isFreeMoon) {
                const nextUsed = getMoonFreeUsed() + 1;
                localStorage.setItem(MOON_FREE_COUNT_KEY, String(nextUsed));
                renderMoonQuotaBadges();
                showToast(currentLang === 'en'
                    ? `Free Moon launch #${nextUsed}/${FREE_MOON_LIMIT} started!`
                    : `달 무료 발송 ${nextUsed}/${FREE_MOON_LIMIT}회차가 시작되었습니다!`);
            } else {
                const launchBtn = document.getElementById('launchVoyageBtn');
                const launchBtnText = document.getElementById('launchVoyageBtnText');
                const originalLabel = launchBtnText ? launchBtnText.innerText : '';

                try {
                    if (launchBtn) launchBtn.disabled = true;
                    if (launchBtnText) {
                        launchBtnText.innerText = currentLang === 'en'
                            ? 'Creating invoice...'
                            : '결제창 생성 중...';
                    }

                    const res = await fetch('/api/create-payment', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            amountUsd: eff.due,
                            planetName,
                            senderName,
                            orderDescription: `WISH-POSTCARD UNIVERSALEON · ${planetName} · ${senderName}`
                        })
                    });

                    const data = await res.json();
                    if (!res.ok || !data.invoice_url) {
                        throw new Error(data.error || 'Failed to create payment invoice');
                    }

                    if (destPlanet.isCustomWorld) {
                        localStorage.setItem(CUSTOM_WORLD_COUNT_KEY, String(getCustomWorldUsedCount() + 1));
                    }

                    paymentId = data.invoice_id || data.order_id || null;
                    window.open(data.invoice_url, '_blank', 'noopener,noreferrer');
                    totalPaidSoFar = Number((totalPaidSoFar + eff.due).toFixed(2));
                    showToast(currentLang === 'en'
                        ? 'NOWPayments checkout opened in a new tab!'
                        : 'NOWPayments 결제창이 새 탭으로 열렸습니다!');
                } catch (err) {
                    console.error('Payment error:', err);
                    showToast(currentLang === 'en'
                        ? `Payment error: ${err.message}`
                        : `결제창 생성 실패: ${err.message}`);
                    return;
                } finally {
                    if (launchBtn) launchBtn.disabled = false;
                    if (launchBtnText && originalLabel) launchBtnText.innerText = originalLabel;
                }
            }

            currentPlanetIndex = targetId;
            activeLegTarget = destPlanet;
            activeLegDays = legDays;
            activeLegElapsedDays = 0;
            activeLegPaid = eff.due;
            isVoyaging = true;

            upsertWishArchive(destPlanet, totalPaidSoFar, eff.isFreeMoon ? 'Free Moon Transit' : 'Paid Transit');

            savePostcardToSupabase({
                sender_name: senderName,
                recipient_name: recipientName,
                wish_text: wishText,
                visibility,
                planet_id: destPlanet.id,
                planet_name: planetName,
                distance_label: destPlanet.distanceLabel,
                fee_label: eff.isFreeMoon ? 'FREE' : `$${eff.due.toFixed(2)} USDT${eff.isHalfOffCustom ? ' (50% OFF)' : ''}`,
                payment_status: eff.isFreeMoon ? 'free' : 'pending',
                payment_id: paymentId
            });

            renderPlanetDropdownAndMap();

            if (currentPlanetIndex + 1 < PLANET_DESTINATIONS.length) {
                const nextP = PLANET_DESTINATIONS[currentPlanetIndex + 1];
                const nextTitle = currentLang === 'en' ? nextP.nameEn : nextP.nameKo;
                document.getElementById('planetSelect').value = String(currentPlanetIndex + 1);
                renderPlanetDropdownAndMap();
                updatePlanetPricingUI();
                document.getElementById('nextPlanetPromptBox').classList.remove('hidden');
                document.getElementById('nextPlanetPromptText').innerText = currentLang === 'en'
                    ? `${destPlanet.nameEn} queued! Select next planet (${nextP.nameEn}) or any planet to pay & travel further.`
                    : `${destPlanet.nameKo} 항행 시작! 바로 다음 행성(${nextTitle}) 또는 원하는 행성을 선택해 결제·이동하세요.`;
            }

            startVoyageLoop();
        }

        function selectNextPlanetAndFocus() {
            if (currentPlanetIndex + 1 < PLANET_DESTINATIONS.length) {
                document.getElementById('planetSelect').value = String(currentPlanetIndex + 1);
                renderPlanetDropdownAndMap();
                updatePlanetPricingUI();
                document.getElementById('planetSelect').focus();
            }
        }

        function stopVoyageLoop() {
            if (voyageLoop) {
                clearInterval(voyageLoop);
                voyageLoop = null;
            }
        }

        function startVoyageLoop() {
            stopVoyageLoop();
            const tickMs = 200;

            voyageLoop = setInterval(() => {
                PUBLIC_WISHERS.forEach(w => {
                    const p = PLANET_DESTINATIONS[w.targetId];
                    if (p && daysPerSecond > 0) {
                        w.elapsedDays = (w.elapsedDays + (daysPerSecond * (tickMs / 1000))) % p.days;
                    }
                });
                renderPublicWishers();

                if (!isVoyaging || !activeLegTarget) return;

                if (daysPerSecond > 0) {
                    activeLegElapsedDays = Math.min(activeLegDays, activeLegElapsedDays + daysPerSecond * (tickMs / 1000));
                }

                const ratio = Math.min(1, activeLegElapsedDays / activeLegDays);
                const pct = Math.round(ratio * 100);
                const bx = activeLegStart.x + (activeLegTarget.x - activeLegStart.x) * ratio;
                const by = activeLegStart.y + (activeLegTarget.y - activeLegStart.y) * ratio;

                document.getElementById('wishBeaconDot').setAttribute('cx', bx.toFixed(1));
                document.getElementById('wishBeaconDot').setAttribute('cy', by.toFixed(1));
                document.getElementById('myBeaconTag').setAttribute('x', (bx + 8).toFixed(1));
                document.getElementById('myBeaconTag').setAttribute('y', (by - 4).toFixed(1));
                document.getElementById('voyageProgressBar').style.width = `${pct}%`;

                const destTitle = currentLang === 'en' ? activeLegTarget.nameEn : activeLegTarget.nameKo;
                document.getElementById('liveDayClock').innerText = currentLang === 'en'
                    ? `Day ${activeLegElapsedDays.toFixed(1)} / ${activeLegDays}.0`
                    : `${activeLegElapsedDays.toFixed(1)}일 / ${activeLegDays}일 항행`;

                document.getElementById('liveSectorLabel').innerText = currentLang === 'en'
                    ? `Moving toward ${destTitle} (${pct}%)`
                    : `${destTitle} 향해 이동 중 (${pct}%)`;

                const costText = activeLegPaid === 0
                    ? (currentLang === 'en' ? 'FREE' : '무료')
                    : `$${activeLegPaid.toFixed(2)} USDT`;
                document.getElementById('liveStatusLabel').innerText = currentLang === 'en'
                    ? `Leg: ${costText} · Pace: ${daysPerSecond}d/s · Distance: ${activeLegTarget.distanceLabel}`
                    : `이번 구간: ${costText} · 속도: ${daysPerSecond}일/초 · 거리: ${activeLegTarget.distanceLabel}`;

                if (ratio >= 1) {
                    isVoyaging = false;
                    stopVoyageLoop();
                    activeLegStart = { x: activeLegTarget.x, y: activeLegTarget.y, days: activeLegTarget.days };
                    upsertWishArchive(activeLegTarget, totalPaidSoFar, 'Arrived');
                    showToast(currentLang === 'en'
                        ? `Arrived at ${activeLegTarget.nameEn}!`
                        : `${destTitle}에 도착했습니다!`);
                    voyageLoop = setInterval(() => {
                        PUBLIC_WISHERS.forEach(w => {
                            const p = PLANET_DESTINATIONS[w.targetId];
                            if (p) w.elapsedDays = (w.elapsedDays + 0.2) % p.days;
                        });
                        renderPublicWishers();
                    }, 500);
                }
            }, tickMs);
        }

        function renderPublicWishers() {
            const mapLayer = document.getElementById('publicTravelersMapLayer');
            const listEl = document.getElementById('publicWishersList');
            if (!mapLayer || !listEl) return;

            const userVis = document.getElementById('visibilitySelect')?.value || 'public';
            const userName = document.getElementById('senderInput')?.value?.trim() || 'You';

            const entries = [...PUBLIC_WISHERS];
            if (userVis === 'public' && activeLegTarget) {
                entries.unshift({
                    name: `${userName} (ME)`,
                    targetId: activeLegTarget.id,
                    elapsedDays: activeLegElapsedDays,
                    wish: document.getElementById('wishTextarea')?.value?.trim() || 'Cosmic wish'
                });
            }

            mapLayer.innerHTML = PUBLIC_WISHERS.map(w => {
                const p = PLANET_DESTINATIONS[w.targetId] || PLANET_DESTINATIONS[1];
                const startX = 28, startY = 146;
                const r = Math.min(1, w.elapsedDays / p.days);
                const x = startX + (p.x - startX) * r;
                const y = startY + (p.y - startY) * r;
                return `
                    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="#22d3ee"/>
                    <text x="${(x + 5).toFixed(1)}" y="${(y - 3).toFixed(1)}" fill="#a5f3fc" font-size="7.2">${escapeHtml(w.name)}</text>
                `;
            }).join('');

            listEl.innerHTML = entries.map(item => {
                const p = PLANET_DESTINATIONS[item.targetId] || PLANET_DESTINATIONS[1];
                const pName = (currentLang === 'en' ? p.nameEn : p.nameKo).split('·')[0].trim();
                const pct = Math.min(100, Math.round((item.elapsedDays / p.days) * 100));
                return `
                    <div class="px-2 py-1 rounded-lg bg-slate-900/90 border border-cyan-500/20 flex items-center justify-between gap-1">
                        <span class="truncate text-cyan-200"><strong>${escapeHtml(item.name)}</strong> → ${escapeHtml(pName)}</span>
                        <span class="font-mono text-amber-300 shrink-0">${item.elapsedDays.toFixed(1)}/${p.days}d (${pct}%)</span>
                    </div>
                `;
            }).join('');
        }

        function getArchiveList() {
            try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
            catch (_) { return []; }
        }

        function saveArchiveList(list) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
            updateArchiveBadge();
        }

        function upsertWishArchive(planet, cumulativePaid, statusLabel) {
            const list = getArchiveList();
            const visibility = document.getElementById('visibilitySelect').value || 'public';
            const planetLabel = currentLang === 'en' ? planet.nameEn : planet.nameKo;
            const existingIdx = list.findIndex(item => item.id === activeWishId);

            const history = existingIdx >= 0 && Array.isArray(list[existingIdx].history)
                ? list[existingIdx].history
                : [];
            const costStr = cumulativePaid === 0 ? 'FREE' : `$${cumulativePaid.toFixed(2)} USDT`;
            history.push(`${planetLabel} [${statusLabel}] (${costStr})`);

            const entry = {
                id: activeWishId || Date.now(),
                to: document.getElementById('recipientInput').value.trim() || 'Cosmic Traveler',
                from: document.getElementById('senderInput').value.trim() || 'Sender',
                wish: document.getElementById('wishTextarea').value.trim(),
                visibility,
                planetId: planet.id,
                paidAmount: Number(cumulativePaid || 0),
                currentPlanet: planetLabel,
                distance: planet.distanceLabel,
                fee: costStr,
                history,
                date: new Date().toISOString().slice(0, 16).replace('T', ' ')
            };

            if (existingIdx >= 0) list[existingIdx] = entry;
            else list.unshift(entry);
            saveArchiveList(list);
        }

        function resumeFromArchive(id) {
            const item = getArchiveList().find(x => String(x.id) === String(id));
            if (!item) return;

            stopVoyageLoop();
            isVoyaging = false;
            isSealed = true;

            document.getElementById('recipientInput').value = item.to || '';
            document.getElementById('senderInput').value = item.from || '';
            document.getElementById('wishTextarea').value = item.wish || '';
            document.getElementById('visibilitySelect').value = item.visibility || 'public';
            updateCharCount();

            activeWishId = item.id;
            totalPaidSoFar = Number(item.paidAmount || 0);
            const savedPlanetId = Number.isInteger(item.planetId) ? item.planetId : 0;
            const pObj = PLANET_DESTINATIONS[savedPlanetId] || PLANET_DESTINATIONS[0];
            currentPlanetIndex = savedPlanetId;
            activeLegStart = { x: pObj.x, y: pObj.y, days: pObj.days };

            closeArchiveModal();
            showStage(4);
            renderMoonQuotaBadges();
            renderPlanetDropdownAndMap();

            const nextIdx = Math.min(PLANET_DESTINATIONS.length - 1, savedPlanetId + 1);
            document.getElementById('planetSelect').value = String(nextIdx);
            updatePlanetPricingUI();
            renderPublicWishers();

            showToast(currentLang === 'en'
                ? 'Loaded wish into voyage stage. Select destination & pay/launch!'
                : '보관함에서 소원을 꺼냈습니다. 목적지를 선택하고 결제·이동하세요!');
        }

        function deleteArchiveItem(id) {
            const nextList = getArchiveList().filter(x => String(x.id) !== String(id));
            saveArchiveList(nextList);
            openArchiveModal();
            showToast(currentLang === 'en' ? 'Deleted from archive.' : '보관함에서 삭제되었습니다.');
        }

        function updateArchiveBadge() {
            const badge = document.getElementById('archiveCountBadge');
            if (badge) badge.innerText = getArchiveList().length;
        }

        function openArchiveModal() {
            const list = getArchiveList();
            const container = document.getElementById('archiveListContainer');
            if (!list.length) {
                container.innerHTML = '<p class="text-center text-sm text-amber-100/60 py-8">No cosmic wishes archived yet.</p>';
            } else {
                container.innerHTML = list.map(item => {
                    const isPriv = item.visibility === 'private';
                    const badgeLabel = isPriv
                        ? (currentLang === 'en' ? 'Private (Only Me)' : '비공개 (나만 보기)')
                        : (currentLang === 'en' ? 'Public' : '공개');
                    const wishText = isPriv
                        ? (currentLang === 'en' ? '[Private Wish — Hidden from others]' : '[비공개 소원 — 작성자만 확인 가능]')
                        : escapeHtml(item.wish);
                    const legTrace = Array.isArray(item.history) && item.history.length
                        ? `<div class="text-[10px] text-amber-200/65 mt-1">Route Log: ${escapeHtml(item.history.join(' → '))}</div>`
                        : '';
                    const resumeLabel = currentLang === 'en' ? 'Resume / Pay' : '다시 꺼내 결제·이동';
                    const deleteLabel = currentLang === 'en' ? 'Delete' : '삭제';

                    return `
                        <div class="p-4 rounded-xl bg-stone-800/80 border border-amber-200/15">
                            <div class="flex justify-between items-center text-xs text-amber-200/75 mb-1">
                                <span><strong>To.</strong> ${escapeHtml(item.to)} · <strong>From.</strong> ${escapeHtml(item.from)}</span>
                                <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isPriv ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}">${badgeLabel}</span>
                            </div>
                            <p class="font-serif-editorial text-sm text-amber-50 my-1.5 whitespace-pre-line">${wishText}</p>
                            ${legTrace}
                            <div class="flex justify-between text-[11px] text-indigo-300 font-mono mt-1.5">
                                <span>📍 ${escapeHtml(item.currentPlanet)} (${escapeHtml(item.distance)})</span>
                                <span class="text-amber-300">${escapeHtml(item.fee)}</span>
                            </div>
                            <div class="flex items-center justify-end gap-2 mt-3 pt-2.5 border-t border-amber-100/10">
                                <button type="button" onclick="resumeFromArchive('${item.id}')" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs">
                                    <i class="fa-solid fa-rocket mr-1"></i>${resumeLabel}
                                </button>
                                <button type="button" onclick="deleteArchiveItem('${item.id}')" class="px-3 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-400/25 text-xs">
                                    <i class="fa-solid fa-trash mr-1"></i>${deleteLabel}
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');
            }
            document.getElementById('archiveModal').classList.remove('hidden');
        }

        function closeArchiveModal() {
            document.getElementById('archiveModal').classList.add('hidden');
        }

        function escapeHtml(str) {
            return String(str).replace(/[&<>"']/g, m => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[m]));
        }

        (function init() {
            try {
                const dateEl = document.getElementById('postcardDateDisplay');
                if (dateEl) dateEl.innerText = new Date().toISOString().slice(0, 10);
                setLanguage(detectBrowserLanguage());
                updateArchiveBadge();
                renderPlanetDropdownAndMap();
                updatePlanetPricingUI();
                renderPublicWishers();
            } catch (err) {
                console.error('Init error:', err);
            }
        })();

        // ===== 시네마틱 5막 오프닝 쇼케이스 & 100% 실제 Supabase DB 전광판 =====
        (function () {
            const canvas = document.getElementById('hp-star-bg');
            const ctx = canvas.getContext('2d');
            let stars = [];
            function resize() {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                stars = Array.from({ length: 110 }, () => ({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    r: Math.random() * 1.6 + 0.3,
                    a: Math.random(),
                    s: Math.random() * 0.015 + 0.004
                }));
            }
            window.addEventListener('resize', resize);
            resize();
            function drawStars() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                for (const st of stars) {
                    st.a += st.s;
                    ctx.fillStyle = `rgba(255, 245, 220, ${0.22 + Math.abs(Math.sin(st.a)) * 0.78})`;
                    ctx.beginPath();
                    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                    ctx.fill();
                }
                requestAnimationFrame(drawStars);
            }
            drawStars();

            // Stage-local particle canvas (twinkling stars, launch sparks, warp streaks, arrival burst)
            const stageCanvas = document.getElementById('hp-stage-canvas');
            const sctx = stageCanvas.getContext('2d');
            const stageFrame = document.getElementById('hp-stage-frame');
            let stageW = 600, stageH = 380;
            let stageMode = 'writing'; // 'writing' | 'sealing' | 'launch' | 'voyage' | 'arrival'
            let stageRafId = null;
            let stageParticles = [];
            let stageStars = [];

            function resizeStageCanvas() {
                const rect = stageFrame.getBoundingClientRect();
                stageW = Math.max(300, Math.round(rect.width));
                stageH = Math.max(260, Math.round(rect.height));
                stageCanvas.width = stageW;
                stageCanvas.height = stageH;
                stageStars = Array.from({ length: 65 }, () => ({
                    x: Math.random() * stageW,
                    y: Math.random() * stageH,
                    r: Math.random() * 1.8 + 0.4,
                    speed: Math.random() * 1.8 + 0.6,
                    phase: Math.random() * Math.PI * 2
                }));
            }
            window.addEventListener('resize', resizeStageCanvas);

            function spawnBurst(cx, cy, count, palette, speedMin, speedMax) {
                for (let k = 0; k < count; k++) {
                    const angle = (Math.PI * 2 * k) / count + (Math.random() - 0.5) * 0.35;
                    const speed = speedMin + Math.random() * (speedMax - speedMin);
                    stageParticles.push({
                        x: cx,
                        y: cy,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed,
                        r: Math.random() * 3 + 1.2,
                        life: 1,
                        decay: 0.012 + Math.random() * 0.014,
                        color: palette[k % palette.length]
                    });
                }
            }

            function renderStageCanvas() {
                if (stopped) {
                    stageRafId = null;
                    return;
                }
                sctx.clearRect(0, 0, stageW, stageH);

                // Stars / warp streaks
                const isVoyage = stageMode === 'voyage';
                const isLaunch = stageMode === 'launch';
                for (const st of stageStars) {
                    st.phase += 0.04;
                    if (isVoyage) {
                        st.x -= st.speed * 5.2;
                        st.y += st.speed * 1.8;
                        if (st.x < -30) { st.x = stageW + 20; st.y = Math.random() * stageH; }
                        if (st.y > stageH + 30) { st.y = -20; st.x = Math.random() * stageW; }
                        sctx.strokeStyle = 'rgba(255, 244, 200, 0.55)';
                        sctx.lineWidth = Math.max(1, st.r * 0.85);
                        sctx.beginPath();
                        sctx.moveTo(st.x, st.y);
                        sctx.lineTo(st.x + st.speed * 12, st.y - st.speed * 4);
                        sctx.stroke();
                    } else if (isLaunch) {
                        st.y += st.speed * 4.5;
                        if (st.y > stageH + 10) { st.y = -10; st.x = Math.random() * stageW; }
                        sctx.strokeStyle = 'rgba(255, 232, 165, 0.45)';
                        sctx.lineWidth = 1.2;
                        sctx.beginPath();
                        sctx.moveTo(st.x, st.y);
                        sctx.lineTo(st.x, st.y - 16);
                        sctx.stroke();
                    } else {
                        const alpha = 0.25 + Math.abs(Math.sin(st.phase)) * 0.72;
                        sctx.fillStyle = `rgba(255, 246, 214, ${alpha})`;
                        sctx.beginPath();
                        sctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                        sctx.fill();
                    }
                }

                // Burst & glow particles
                for (let p = stageParticles.length - 1; p >= 0; p--) {
                    const pt = stageParticles[p];
                    pt.x += pt.vx;
                    pt.y += pt.vy;
                    pt.vx *= 0.985;
                    pt.vy *= 0.985;
                    pt.life -= pt.decay;
                    if (pt.life <= 0) {
                        stageParticles.splice(p, 1);
                        continue;
                    }
                    sctx.globalAlpha = pt.life;
                    sctx.fillStyle = pt.color;
                    sctx.beginPath();
                    sctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
                    sctx.fill();
                }
                sctx.globalAlpha = 1;

                stageRafId = requestAnimationFrame(renderStageCanvas);
            }

            // Live Supabase Ticker
            const tickerBox = document.getElementById('hp-ticker-viewport');
            let tickerEls = [];
            let tickerInterval = null;

            async function refreshLiveTicker() {
                const t = I18N_DICT[activeLangCode] || I18N_DICT.en;
                const rows = await fetchRecentPublicPostcards();
                if (tickerInterval) {
                    clearInterval(tickerInterval);
                    tickerInterval = null;
                }
                tickerBox.innerHTML = '';

                if (!rows.length) {
                    const emptyEl = document.createElement('div');
                    emptyEl.className = 'hp-ticker-item active';
                    emptyEl.innerHTML = t.tickerEmpty;
                    tickerBox.appendChild(emptyEl);
                    return;
                }

                tickerEls = rows.map((row, idx) => {
                    const el = document.createElement('div');
                    el.className = 'hp-ticker-item' + (idx === 0 ? ' active' : '');
                    const pName = (row.planet_name || 'Universe').split('·')[0].trim();
                    const feeBadge = row.fee_label === 'FREE'
                        ? (activeLangCode === 'ko' ? '무료 발송' : 'FREE')
                        : escapeHtml(row.fee_label || 'PAID');
                    const relTime = formatRelativeTime(row.created_at);
                    el.innerHTML = activeLangCode === 'ko'
                        ? `<strong>${escapeHtml(row.sender_name || 'Traveler')}</strong> 님이 <strong>${escapeHtml(pName)}</strong> 으로 소망 엽서를 발송했습니다 · <span style="opacity:.75">${feeBadge} · ${relTime}</span>`
                        : `<strong>${escapeHtml(row.sender_name || 'Traveler')}</strong> launched a wish to <strong>${escapeHtml(pName)}</strong> · <span style="opacity:.75">${feeBadge} · ${relTime}</span>`;
                    tickerBox.appendChild(el);
                    return el;
                });

                if (tickerEls.length > 1) {
                    let tIdx = 0;
                    tickerInterval = setInterval(() => {
                        tickerEls[tIdx].classList.remove('active');
                        tIdx = (tIdx + 1) % tickerEls.length;
                        tickerEls[tIdx].classList.add('active');
                    }, 3000);
                }
            }
            window.refreshLiveTicker = refreshLiveTicker;
            refreshLiveTicker();

            const showcase = document.getElementById('hp-hero-showcase');
            const startBtn = document.getElementById('hp-start-now-btn');
            const reopenBtn = document.getElementById('hp-floating-reopen');
            const env = document.getElementById('hp-envelope');
            const pen = document.getElementById('hp-pen-icon');
            const mailbox = document.getElementById('hp-mailbox-rocket');
            const trail = document.getElementById('hp-trail');
            const typed = document.getElementById('hp-typed-text');
            const cursor = document.getElementById('hp-cursor');
            const voyageScene = document.getElementById('hp-voyage-scene');
            const planetScene = document.getElementById('hp-planet-scene');
            const planetOrb = document.getElementById('hp-planet-orb');
            const planetName = document.getElementById('hp-planet-name');
            const actTextEl = document.getElementById('hp-stage-act-text');
            const cap = document.getElementById('hp-showcase-caption');
            const sub = document.getElementById('hp-showcase-sub');
            const actButtons = Array.from(document.querySelectorAll('.hp-act-pill'));

            const planetVisuals = [
                { bg: 'radial-gradient(circle at 30% 30%, #f9f7ee, #a8a59b 68%, #4d4c48)', glow: 'rgba(249,247,238,0.62)' },
                { bg: 'radial-gradient(circle at 30% 30%, #ffa880, #c24b27 68%, #5e1f0e)', glow: 'rgba(255,140,92,0.65)' },
                { bg: 'radial-gradient(circle at 30% 30%, #fae2b8, #c48e54 64%, #6e4823)', glow: 'rgba(250,226,184,0.62)' },
                { bg: 'radial-gradient(circle at 30% 30%, #f5d0fe, #9333ea 64%, #3b0764)', glow: 'rgba(232,121,249,0.72)' }
            ];

            let timers = [];
            let typeTimer = null;
            let cycle = 0;
            let stopped = false;

            function clearAll() {
                timers.forEach(clearTimeout);
                timers = [];
                if (typeTimer) {
                    clearInterval(typeTimer);
                    typeTimer = null;
                }
            }

            function setActIndicator(actIdx) {
                const t = I18N_DICT[activeLangCode] || I18N_DICT.en;
                actButtons.forEach((btn, i) => btn.classList.toggle('active', i === actIdx));
                if (actTextEl && Array.isArray(t.actTags) && t.actTags[actIdx]) {
                    actTextEl.textContent = t.actTags[actIdx];
                }
                const modes = ['writing', 'sealing', 'launch', 'voyage', 'arrival'];
                stageMode = modes[actIdx] || 'writing';
                stageFrame.classList.remove('mode-voyage', 'mode-arrival');
                if (stageMode === 'voyage') stageFrame.classList.add('mode-voyage');
                if (stageMode === 'arrival') stageFrame.classList.add('mode-arrival');
            }

            function resetSceneElements() {
                env.className = 'hp-envelope';
                mailbox.className = 'hp-mailbox-rocket';
                trail.className = 'hp-trail';
                voyageScene.classList.remove('active');
                planetScene.classList.remove('active');
            }

            function runAct(startActIdx) {
                if (stopped) return;
                clearAll();
                if (!stageRafId) {
                    resizeStageCanvas();
                    stageRafId = requestAnimationFrame(renderStageCanvas);
                }

                const t = I18N_DICT[activeLangCode] || I18N_DICT.en;
                const pIdx = cycle % planetVisuals.length;
                const wishText = t.sampleWishes[cycle % t.sampleWishes.length];
                const pVisual = planetVisuals[pIdx];
                const pLabel = t.samplePlanets[pIdx];

                const schedule = (fn, delay) => timers.push(setTimeout(() => { if (!stopped) fn(); }, delay));

                const playAct1 = (offset) => {
                    schedule(() => {
                        resetSceneElements();
                        env.classList.add('writing-glow');
                        setActIndicator(0);
                        typed.textContent = '';
                        cursor.style.display = 'inline-block';
                        if (pen) pen.style.display = 'inline-block';
                        cap.textContent = t.step1;
                        sub.textContent = t.stepSubStart;

                        let i = 0;
                        typeTimer = setInterval(() => {
                            if (i < wishText.length) {
                                typed.textContent += wishText[i++];
                            } else {
                                clearInterval(typeTimer);
                                typeTimer = null;
                            }
                        }, 58);
                    }, offset);
                };

                const playAct2 = (offset) => {
                    schedule(() => {
                        if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
                        typed.textContent = wishText;
                        cursor.style.display = 'none';
                        if (pen) pen.style.display = 'none';
                        resetSceneElements();
                        env.classList.add('sealed');
                        setActIndicator(1);
                        cap.textContent = t.step2;
                        sub.textContent = t.stepSubSeal;
                    }, offset);

                    schedule(() => {
                        env.classList.add('stamped');
                        cap.textContent = t.step3;
                        spawnBurst(stageW / 2, stageH / 2 + 12, 20, ['#fde047', '#fbbf24', '#fff8d6'], 1.2, 3.6);
                    }, offset + 950);
                };

                const playAct3 = (offset) => {
                    schedule(() => {
                        resetSceneElements();
                        env.classList.add('sealed', 'stamped');
                        mailbox.classList.add('show');
                        setActIndicator(2);
                        cap.textContent = t.step4;
                        sub.textContent = t.stepSubBox;
                    }, offset);

                    schedule(() => {
                        env.classList.add('into-mailbox');
                        sub.textContent = t.stepSubOrbit;
                    }, offset + 550);

                    schedule(() => {
                        env.classList.add('hidden-stage');
                        mailbox.classList.add('blastoff');
                        trail.classList.add('active');
                        cap.textContent = t.step5;
                        sub.textContent = `${pLabel.split(' ')[0]} ${pLabel.split(' ')[1] || ''}${t.stepSubFly}`;
                        spawnBurst(stageW / 2, stageH - 58, 28, ['#ffffff', '#fde047', '#f97316', '#fbbf24'], 1.4, 4.4);
                    }, offset + 1350);
                };

                const playAct4 = (offset) => {
                    schedule(() => {
                        resetSceneElements();
                        env.classList.add('hidden-stage');
                        voyageScene.classList.add('active');
                        setActIndicator(3);
                        cap.textContent = t.stepVoyage || t.step5;
                        sub.textContent = t.stepVoyageSub || t.stepSubOrbit;
                    }, offset);
                };

                const playAct5 = (offset) => {
                    schedule(() => {
                        resetSceneElements();
                        env.classList.add('hidden-stage');
                        planetOrb.style.background = pVisual.bg;
                        planetOrb.style.boxShadow = `0 0 56px ${pVisual.glow}, inset -20px -20px 30px rgba(0,0,0,0.45)`;
                        planetName.textContent = pLabel;
                        planetScene.classList.add('active');
                        setActIndicator(4);
                        cap.textContent = t.stepArrival || t.step6;
                        sub.textContent = t.stepSubDone;
                        spawnBurst(stageW / 2, stageH / 2 - 20, 38, ['#fff8c5', '#fde047', '#f59e0b', '#f0abfc', '#ffffff'], 1.5, 5.2);
                    }, offset);
                };

                if (startActIdx === 0) {
                    playAct1(0);
                    playAct2(2750);
                    playAct3(4750);
                    playAct4(7450);
                    playAct5(9850);
                    schedule(() => { cycle++; runAct(0); }, 12850);
                } else if (startActIdx === 1) {
                    playAct2(0);
                    playAct3(2100);
                    playAct4(4800);
                    playAct5(7200);
                    schedule(() => { cycle++; runAct(0); }, 10200);
                } else if (startActIdx === 2) {
                    playAct3(0);
                    playAct4(2800);
                    playAct5(5200);
                    schedule(() => { cycle++; runAct(0); }, 8200);
                } else if (startActIdx === 3) {
                    playAct4(0);
                    playAct5(2500);
                    schedule(() => { cycle++; runAct(0); }, 5500);
                } else {
                    playAct5(0);
                    schedule(() => { cycle++; runAct(0); }, 3400);
                }
            }

            actButtons.forEach((btn) => {
                btn.addEventListener('click', () => {
                    const idx = Number(btn.dataset.act || 0);
                    stopped = false;
                    runAct(idx);
                });
            });

            window.onShowcaseLanguageChanged = function () {
                refreshLiveTicker();
                if (!stopped) {
                    runAct(0);
                }
            };

            function dismissShowcaseOverlay(goToWrite) {
                stopped = true;
                clearAll();
                if (stageRafId) {
                    cancelAnimationFrame(stageRafId);
                    stageRafId = null;
                }
                const adModal = document.getElementById('hp-global-ad-modal');
                if (adModal) adModal.classList.add('hidden');
                showcase.classList.add('hidden');
                reopenBtn.classList.add('visible');
                if (goToWrite) {
                    showStage(2);
                }
            }
            window.dismissShowcaseOverlay = dismissShowcaseOverlay;

            startBtn.addEventListener('click', () => {
                dismissShowcaseOverlay(true);
            });

            reopenBtn.addEventListener('click', () => {
                stopped = false;
                reopenBtn.classList.remove('visible');
                showcase.classList.remove('hidden');
                refreshLiveTicker();
                resizeStageCanvas();
                runAct(0);
            });

            resizeStageCanvas();
            runAct(0);
        })();
    </script>
</body>
</html>
