import { useState, useEffect, useRef, useCallback } from "react";

/* ─── Fonts ──────────────────────────────────────────────────────────────────── */
const FONT_LINK = document.createElement("link");
FONT_LINK.rel = "stylesheet";
FONT_LINK.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700;800&family=Syne:wght@700;800&display=swap";
document.head.appendChild(FONT_LINK);

/* ─── Global CSS ─────────────────────────────────────────────────────────────── */
const STYLE = document.createElement("style");
STYLE.textContent = `
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#06040f;color:#e2e8f0;font-family:'Lexend',sans-serif;overflow-x:hidden}
  ::-webkit-scrollbar{width:5px;height:5px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.12);border-radius:99px}

  @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes slideRight{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:translateX(0)}}
  @keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes shimmer{0%{background-position:-400% 0}100%{background-position:400% 0}}
  @keyframes orb1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-40px) scale(1.1)}}
  @keyframes orb2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-50px,60px) scale(0.9)}}
  @keyframes orb3{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(40px,50px) scale(1.05)}66%{transform:translate(-30px,-30px) scale(.95)}}

  .au{animation:fadeUp .45s ease forwards}
  .au1{animation:fadeUp .45s .07s ease both}
  .au2{animation:fadeUp .45s .14s ease both}
  .au3{animation:fadeUp .45s .21s ease both}
  .au4{animation:fadeUp .45s .28s ease both}
  .au5{animation:fadeUp .45s .35s ease both}
  .spinner{width:18px;height:18px;border:2px solid rgba(255,255,255,.2);border-top-color:#818cf8;border-radius:50%;animation:spin .7s linear infinite;display:inline-block}

  .glass{background:rgba(255,255,255,.045);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:1px solid rgba(255,255,255,.09)}
  .glass-md{background:rgba(255,255,255,.035);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.07)}
  .glass-sm{background:rgba(255,255,255,.025);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.06)}

  .btn{display:inline-flex;align-items:center;gap:7px;padding:10px 22px;border-radius:10px;border:none;cursor:pointer;font-family:'Lexend',sans-serif;font-size:13.5px;font-weight:600;letter-spacing:.01em;transition:all .18s;white-space:nowrap}
  .btn:disabled{opacity:.4;cursor:not-allowed!important;transform:none!important}
  .btn-p{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff}
  .btn-p:hover:not(:disabled){opacity:.88;transform:translateY(-1px);box-shadow:0 8px 24px rgba(99,102,241,.35)}
  .btn-s{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#94a3b8}
  .btn-s:hover:not(:disabled){background:rgba(255,255,255,.1);color:#e2e8f0}
  .btn-g{background:transparent;border:none;color:#64748b;padding:6px 12px}
  .btn-g:hover{color:#94a3b8;background:rgba(255,255,255,.05)}
  .btn-danger{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.25);color:#fca5a5;padding:6px 12px;font-size:12px}
  .btn-danger:hover{background:rgba(239,68,68,.18)}
  .btn-green{background:linear-gradient(135deg,#059669,#10b981);color:#fff}
  .btn-green:hover:not(:disabled){opacity:.88;transform:translateY(-1px)}

  .inp{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:11px;color:#e2e8f0;font-family:'Lexend',sans-serif;font-size:14px;line-height:1.65;padding:12px 16px;width:100%;outline:none;transition:border-color .2s,box-shadow .2s}
  .inp:focus{border-color:rgba(99,102,241,.55);box-shadow:0 0 0 3px rgba(99,102,241,.1)}
  .inp::placeholder{color:#475569}
  textarea.inp{resize:vertical;min-height:120px}

  .tab{padding:8px 18px;border-radius:8px;border:none;background:transparent;color:#64748b;cursor:pointer;font-family:'Lexend',sans-serif;font-size:13px;font-weight:500;transition:all .18s}
  .tab:hover:not(.tab-active){color:#94a3b8}
  .tab-active{background:rgba(99,102,241,.18);color:#a5b4fc}

  .prof-btn{padding:7px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#64748b;cursor:pointer;font-family:'Lexend',sans-serif;font-size:12.5px;font-weight:500;transition:all .18s}
  .prof-default.active{background:rgba(99,102,241,.22);border-color:#6366f1;color:#a5b4fc}
  .prof-dyslexia.active{background:rgba(245,158,11,.22);border-color:#f59e0b;color:#fcd34d}
  .prof-adhd.active{background:rgba(16,185,129,.22);border-color:#10b981;color:#6ee7b7}

  .kw{display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(99,102,241,.15);border:1px solid rgba(99,102,241,.3);color:#a5b4fc;font-size:12px;font-weight:500;margin:3px;cursor:pointer;transition:all .18s}
  .kw:hover{background:rgba(99,102,241,.28)}
  .action-row{display:flex;align-items:flex-start;gap:10px;padding:10px 14px;border-radius:10px;background:rgba(16,185,129,.07);border:1px solid rgba(16,185,129,.18);margin-bottom:8px;color:#6ee7b7;font-size:13.5px}
  .chunk-card{padding:22px;border-radius:14px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.025);margin-bottom:14px}

  .cword{cursor:pointer;border-radius:3px;transition:background .15s,color .15s}
  .cword:hover{background:rgba(139,92,246,.28);color:#c4b5fd;padding:0 2px}
  .dyslexia-mode .cword:hover{background:rgba(245,158,11,.28);color:#fcd34d}

  .qopt{width:100%;text-align:left;padding:11px 16px;border-radius:10px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.03);color:#cbd5e1;cursor:pointer;font-family:'Lexend',sans-serif;font-size:13.5px;margin-bottom:8px;transition:all .18s}
  .qopt:hover:not(:disabled){background:rgba(99,102,241,.14);border-color:rgba(99,102,241,.35);color:#a5b4fc}
  .qopt.sel{background:rgba(99,102,241,.18);border-color:#6366f1;color:#a5b4fc}
  .qopt.correct{background:rgba(16,185,129,.18);border-color:#10b981;color:#6ee7b7}
  .qopt.wrong{background:rgba(239,68,68,.18);border-color:#ef4444;color:#fca5a5}

  .notif{position:fixed;top:22px;right:22px;padding:11px 18px;border-radius:11px;font-size:13px;font-weight:500;z-index:9999;animation:slideDown .3s ease;display:flex;align-items:center;gap:8px;max-width:300px;box-shadow:0 8px 30px rgba(0,0,0,.35)}
  .notif-success{background:rgba(16,185,129,.92);color:#fff}
  .notif-error{background:rgba(239,68,68,.92);color:#fff}
  .notif-info{background:rgba(99,102,241,.92);color:#fff}

  .modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.72);backdrop-filter:blur(10px);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .2s ease}
  .modal-card{background:linear-gradient(135deg,rgba(15,10,35,.97),rgba(6,4,15,.97));border:1px solid rgba(99,102,241,.25);border-radius:20px;padding:32px;max-width:460px;width:100%;box-shadow:0 30px 70px rgba(0,0,0,.6);animation:fadeUp .3s ease}

  .stat-card{padding:20px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}
  .vocab-row{padding:14px 16px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);margin-bottom:8px}
  .hist-row{padding:13px 16px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);margin-bottom:8px;cursor:pointer;transition:background .18s}
  .hist-row:hover{background:rgba(255,255,255,.06)}

  .progress-bar{height:4px;background:rgba(255,255,255,.08);border-radius:999px;overflow:hidden}
  .progress-fill{height:100%;background:linear-gradient(90deg,#6366f1,#8b5cf6,#ec4899);border-radius:999px;transition:width .4s ease}

  .badge{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase}
  .badge-p{background:rgba(99,102,241,.18);color:#a5b4fc;border:1px solid rgba(99,102,241,.28)}
  .badge-g{background:rgba(16,185,129,.18);color:#6ee7b7;border:1px solid rgba(16,185,129,.28)}
  .badge-a{background:rgba(245,158,11,.18);color:#fcd34d;border:1px solid rgba(245,158,11,.28)}
  .badge-r{background:rgba(239,68,68,.18);color:#fca5a5;border:1px solid rgba(239,68,68,.28)}

  .shimmer-line{background:linear-gradient(90deg,rgba(255,255,255,.04) 25%,rgba(255,255,255,.09) 50%,rgba(255,255,255,.04) 75%);background-size:400% auto;animation:shimmer 1.8s linear infinite;border-radius:6px}

  .nudge{position:fixed;bottom:28px;right:28px;padding:16px 22px;border-radius:16px;background:rgba(99,102,241,.92);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.18);color:#fff;z-index:400;animation:slideDown .3s ease;max-width:300px;box-shadow:0 12px 35px rgba(99,102,241,.35)}

  /* Auth page */
  .auth-left{background:linear-gradient(145deg,#0f0720 0%,#0a0518 50%,#060410 100%)}
  .auth-inp-wrap{position:relative}
  .auth-inp-wrap svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#475569;pointer-events:none}
  .auth-inp-wrap .inp{padding-left:42px}
  .auth-divider{display:flex;align-items:center;gap:12px;margin:18px 0;color:#334155;font-size:12px}
  .auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.07)}
  .social-btn{display:flex;align-items:center;justify-content:center;gap:9px;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.04);color:#94a3b8;cursor:pointer;font-family:'Lexend',sans-serif;font-size:13px;font-weight:500;transition:all .18s;flex:1}
  .social-btn:hover{background:rgba(255,255,255,.08);color:#e2e8f0}

  /* Sidebar */
  .sidebar-item{display:flex;align-items:center;gap:11px;padding:9px 14px;border-radius:10px;cursor:pointer;font-size:13.5px;font-weight:500;color:#64748b;transition:all .18s;border:1px solid transparent}
  .sidebar-item:hover{background:rgba(255,255,255,.05);color:#94a3b8}
  .sidebar-item.active{background:rgba(99,102,241,.16);border-color:rgba(99,102,241,.25);color:#a5b4fc}
`;
document.head.appendChild(STYLE);

/* ─── SVG Icons ──────────────────────────────────────────────────────────────── */
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  // Icons that need multiple paths rendered separately
  const multiPath = {
    eyeoff: ["M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24", "M1 1l22 22"],
  };
  const paths = {
    brain:    "M12 2a4 4 0 0 1 4 4 4 4 0 0 1-1.16 2.77A4 4 0 0 1 16 12a4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 1.16-2.77A4 4 0 0 1 8 6a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2c0 .74.4 1.38 1 1.73V10h2V7.73c.6-.35 1-.99 1-1.73a2 2 0 0 0-2-2zm0 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    book:     "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z",
    quiz:     "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
    vocab:    "M12 6.25278V19.2528M12 6.25278C12 6.25278 9.5 4 7 4C4.5 4 3 5.5 3 5.5V18.5C3 18.5 4.5 17 7 17C9.5 17 12 19.2528 12 19.2528M12 6.25278C12 6.25278 14.5 4 17 4C19.5 4 21 5.5 21 5.5V18.5C21 18.5 19.5 17 17 17C14.5 17 12 19.2528 12 19.2528",
    history:  "M3 3v5h5M3.05 13A9 9 0 1 0 6 5.3L3 8",
    logout:   "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    user:     "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    mail:     "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
    lock:     "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4",
    eye:      "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    check:    "M20 6L9 17l-5-5",
    x:        "M18 6L6 18M6 6l12 12",
    plus:     "M12 5v14M5 12h14",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    zap:      "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    star:     "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    sparkle:  "M12 3v1M12 20v1M3 12h1M20 12h1M5.64 5.64l.7.7M17.66 17.66l.7.7M5.64 18.36l.7-.7M17.66 6.34l.7-.7M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
    grid:     "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    flame:    "M12 2c0 0-5 4-5 9a5 5 0 0 0 10 0c0-5-5-9-5-9zm0 0s-2 3-2 5a2 2 0 0 0 4 0c0-2-2-5-2-5z",
    chart:    "M18 20V10M12 20V4M6 20v-6",
    trash:    "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
  };

  if (multiPath[name]) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {multiPath[name].map((d, i) => <path key={i} d={d} />)}
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name] || ""} />
    </svg>
  );
};

/* ─── Helpers ────────────────────────────────────────────────────────────────── */
// ── API helpers (relative URLs — works on any port) ──────────────────────────
const API_BASE = "/api";

async function apiFetch(path, opts = {}) {
  const token = localStorage.getItem("nl_token");
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...opts,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// ── All AI calls go through backend (/api/ai/...) ────────────────────────────
async function callAI(type, payload) {
  const token = localStorage.getItem("nl_token");
  let res;
  try {
    res = await fetch(`/api/ai/${type}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Cannot reach backend. Make sure you ran: cd backend && npm run dev");
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "AI request failed");
  return data;
}

const SAMPLE = `The mitochondria are membrane-bound organelles found in the cytoplasm of eukaryotic cells. They generate most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy. Mitochondria contain their own DNA, distinct from nuclear DNA, leading scientists to believe they were once independent prokaryotic organisms engulfed by a larger cell in a process called endosymbiosis. This hypothesis is supported by the fact that mitochondrial DNA is circular, similar to bacterial DNA, and mitochondria replicate independently through binary fission.

The process by which mitochondria produce ATP is called oxidative phosphorylation, involving the electron transport chain embedded in the inner mitochondrial membrane. Electrons derived from NADH and FADH2 are passed along protein complexes, pumping protons across the membrane to create an electrochemical gradient. This gradient drives ATP synthase, synthesizing ATP from ADP and inorganic phosphate. A single glucose molecule can yield approximately 30–32 ATP molecules through oxidative phosphorylation, compared to just 2 ATP during anaerobic glycolysis.

Beyond energy production, mitochondria play critical roles in calcium signaling, apoptosis, thermogenesis, and cell cycle regulation. Dysfunction has been implicated in neurodegenerative disorders such as Parkinson's and Alzheimer's disease, metabolic syndromes, and various cancers. Researchers are actively investigating mitochondria-targeted therapies for these conditions.`;

/* ─── Ambient Background ─────────────────────────────────────────────────────── */
function Ambient() {
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(99,102,241,.14) 0%,transparent 70%)", animation: "orb1 18s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "-15%", right: "-10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle,rgba(139,92,246,.11) 0%,transparent 70%)", animation: "orb2 22s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: "40%", left: "45%", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle,rgba(16,185,129,.07) 0%,transparent 70%)", animation: "orb3 26s ease-in-out infinite" }} />
    </div>
  );
}

/* ─── Notification ───────────────────────────────────────────────────────────── */
function Notif({ msg, type }) {
  if (!msg) return null;
  const icons = { success: "✅", error: "❌", info: "💡" };
  return <div className={`notif notif-${type}`}>{icons[type]} {msg}</div>;
}

/* ─── Word Modal ─────────────────────────────────────────────────────────────── */
function WordModal({ word, onClose, onSave }) {
  const [def, setDef] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const result = await callAI("define", { word });
        const parsed = result.data;
        setDef(parsed);
        if (onSave) onSave(parsed);
      } catch {
        setDef({ word, definition: "Definition not available.", example: "", partOfSpeech: "unknown", synonyms: [] });
      }
      setLoading(false);
    })();
  }, [word]);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <div style={{ fontSize: "11px", color: "#6366f1", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: "4px", fontWeight: 600 }}>Word Definition</div>
            <h2 style={{ fontSize: "26px", fontWeight: 700, color: "#f1f5f9", fontFamily: "'Syne',sans-serif" }}>{word}</h2>
          </div>
          <button className="btn btn-s" style={{ padding: "6px 10px" }} onClick={onClose}><Icon name="x" size={14} /></button>
        </div>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#8b5cf6" }}><div className="spinner" /> Looking up definition…</div>
        ) : def && (
          <>
            <span className="badge badge-p" style={{ marginBottom: "14px" }}>{def.partOfSpeech}</span>
            <p style={{ fontSize: "15px", color: "#cbd5e1", lineHeight: 1.7, marginBottom: "14px" }}>{def.definition}</p>
            {def.example && (
              <div style={{ padding: "12px 16px", borderRadius: 10, background: "rgba(99,102,241,.1)", borderLeft: "3px solid #6366f1", marginBottom: "14px" }}>
                <div style={{ fontSize: "11px", color: "#6366f1", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4, fontWeight: 600 }}>Example</div>
                <p style={{ fontSize: "13.5px", color: "#94a3b8", fontStyle: "italic" }}>{def.example}</p>
              </div>
            )}
            {def.synonyms?.length > 0 && (
              <div>
                <div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 8, fontWeight: 600 }}>Synonyms</div>
                <div>{def.synonyms.map((s, i) => <span key={i} className="kw" style={{ cursor: "default" }}>{s}</span>)}</div>
              </div>
            )}
            <div style={{ marginTop: 16, fontSize: 12, color: "#475569" }}>✅ Saved to your vocabulary list</div>
          </>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   AUTH PAGES
══════════════════════════════════════════════════════════════════════════════ */
function AuthPage({ onAuth }) {
  const [mode, setMode] = useState("login"); // login | register
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notif, setNotif] = useState(null);

  const notify = (msg, type = "success") => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3500);
  };

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setError(""); };

  const handleSubmit = async () => {
    setError("");
    if (mode === "register") {
      if (!form.name.trim()) return setError("Please enter your name.");
      if (!form.email.trim()) return setError("Please enter your email.");
      if (form.password.length < 6) return setError("Password must be at least 6 characters.");
      if (form.password !== form.confirm) return setError("Passwords do not match.");
    } else {
      if (!form.email.trim() || !form.password) return setError("Email and password are required.");
    }
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const body = mode === "login"
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const data = await apiFetch(endpoint, { method: "POST", body: JSON.stringify(body) });
      localStorage.setItem("nl_token", data.token);
      notify(mode === "login" ? `Welcome back, ${data.user.name}! 👋` : `Account created! Welcome, ${data.user.name}! 🎉`);
      setTimeout(() => onAuth(data.user), 800);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const demoLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: "demo@neurolearn.ai", password: "demo123" }),
      });
      localStorage.setItem("nl_token", data.token);
      notify(`Welcome, ${data.user.name}! 👋`);
      setTimeout(() => onAuth(data.user), 800);
    } catch (e) {
      setError("Demo login failed: " + e.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", position: "relative" }}>
      <Ambient />
      {notif && <Notif msg={notif.msg} type={notif.type} />}

      {/* Left panel — branding */}
      <div className="auth-left" style={{ flex: "0 0 46%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "48px", position: "relative", overflow: "hidden", zIndex: 1 }}>
        {/* decorative rings */}
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: 360, height: 360, borderRadius: "50%", border: "1px solid rgba(99,102,241,.18)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-40px", right: "-40px", width: 260, height: 260, borderRadius: "50%", border: "1px solid rgba(99,102,241,.12)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "80px", left: "-60px", width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(139,92,246,.12)", pointerEvents: "none" }} />

        {/* Logo */}
        <div className="au" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: "0 8px 24px rgba(99,102,241,.4)" }}>🧠</div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: "#f1f5f9", letterSpacing: "-.02em" }}>NeuroLearn</div>
            <div style={{ fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: ".08em" }}>Adaptive Platform</div>
          </div>
        </div>

        {/* Hero text */}
        <div className="au2">
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,3.5vw,42px)", fontWeight: 800, lineHeight: 1.15, color: "#f1f5f9", marginBottom: 18, letterSpacing: "-.03em" }}>
            Learning that<br />
            <span style={{ background: "linear-gradient(135deg,#818cf8,#c084fc,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              adapts to you
            </span>
          </h1>
          <p style={{ color: "#64748b", fontSize: "15px", lineHeight: 1.7, maxWidth: 340 }}>
            Personalized AI-powered education for dyslexia, ADHD, and every unique mind. Simplify any text, build vocabulary, and track your progress.
          </p>
        </div>

        {/* Feature pills */}
        <div className="au3" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { icon: "brain",   color: "#818cf8", label: "AI Text Simplification",    sub: "Complex content made clear" },
            { icon: "zap",     color: "#34d399", label: "ADHD & Dyslexia Modes",     sub: "Tailored reading profiles" },
            { icon: "quiz",    color: "#f472b6", label: "Smart Quizzes",              sub: "Test understanding instantly" },
          ].map(f => (
            <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 12, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${f.color}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={f.icon} size={17} color={f.color} />
              </div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "#e2e8f0" }}>{f.label}</div>
                <div style={{ fontSize: 12, color: "#475569" }}>{f.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 48px", position: "relative", zIndex: 1 }}>
        <div style={{ width: "100%", maxWidth: 420 }}>

          {/* Tab switcher */}
          <div className="au glass" style={{ display: "flex", borderRadius: 12, padding: 5, marginBottom: 32 }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(""); }} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 600, fontSize: 13.5, transition: "all .2s", background: mode === m ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "transparent", color: mode === m ? "#fff" : "#64748b" }}>
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <div key={mode}>
            <h2 className="au" style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 800, color: "#f1f5f9", marginBottom: 6, letterSpacing: "-.02em" }}>
              {mode === "login" ? "Welcome back 👋" : "Start your journey ✨"}
            </h2>
            <p className="au1" style={{ color: "#64748b", fontSize: 14, marginBottom: 28 }}>
              {mode === "login" ? "Sign in to continue your learning" : "Create your personalized learning account"}
            </p>

            <div className="au2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {mode === "register" && (
                <div>
                  <label style={{ fontSize: 12.5, color: "#64748b", fontWeight: 600, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em" }}>Full Name</label>
                  <div className="auth-inp-wrap">
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#475569", pointerEvents: "none" }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /></svg>
                    <input className="inp" style={{ paddingLeft: 42 }} type="text" placeholder="Your full name" value={form.name} onChange={e => set("name", e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
                  </div>
                </div>
              )}

              <div>
                <label style={{ fontSize: 12.5, color: "#64748b", fontWeight: 600, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em" }}>Email</label>
                <div className="auth-inp-wrap">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#475569", pointerEvents: "none" }}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6" /></svg>
                  <input className="inp" style={{ paddingLeft: 42 }} type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 12.5, color: "#64748b", fontWeight: 600, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em" }}>Password</label>
                <div style={{ position: "relative" }}>
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#475569", pointerEvents: "none", zIndex: 1 }}><path d="M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4" /></svg>
                  <input className="inp" style={{ paddingLeft: 42, paddingRight: 48 }} type={showPw ? "text" : "password"} placeholder={mode === "register" ? "Min. 6 characters" : "Your password"} value={form.password} onChange={e => set("password", e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); setShowPw(v => !v); }}
                    style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, color: "#94a3b8", cursor: "pointer", padding: "4px 6px", zIndex: 3, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}
                    title={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw
                      ? <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                      : <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    }
                  </button>
                </div>
              </div>

              {mode === "register" && (
                <div>
                  <label style={{ fontSize: 12.5, color: "#64748b", fontWeight: 600, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: ".05em" }}>Confirm Password</label>
                  <div className="auth-inp-wrap">
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#475569", pointerEvents: "none" }}><path d="M20 6L9 17l-5-5" /></svg>
                    <input className="inp" style={{ paddingLeft: 42 }} type={showPw ? "text" : "password"} placeholder="Re-enter password" value={form.confirm} onChange={e => set("confirm", e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="au" style={{ marginTop: 14, padding: "10px 14px", borderRadius: 10, background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.25)", color: "#fca5a5", fontSize: 13 }}>
                ⚠️ {error}
              </div>
            )}

            <div className="au3" style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <button className="btn btn-p" style={{ width: "100%", justifyContent: "center", padding: "12px 0", fontSize: 15 }} onClick={handleSubmit} disabled={loading}>
                {loading ? <><div className="spinner" />{mode === "login" ? "Signing in…" : "Creating account…"}</> : mode === "login" ? "Sign In →" : "Create Account →"}
              </button>

              <div className="auth-divider">or continue with</div>

              <div style={{ display: "flex", gap: 10 }}>
                <button className="social-btn" onClick={demoLogin}>
                  <span>🎭</span> Demo Account
                </button>
                <button className="social-btn" onClick={() => setError("Google login not configured. Please use email/password or Demo Account.")}>
                  <svg width={16} height={16} viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════════════════════════════════════ */
function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab]     = useState("learn");
  const [profile, setProfile]         = useState(user.profile || "default");
  const [inputText, setInputText]     = useState(SAMPLE);
  const [processed, setProcessed]     = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showInput, setShowInput]     = useState(true);
  const [chunkIdx, setChunkIdx]       = useState(0);
  const [vocab, setVocab]             = useState([]);
  const [history, setHistory]         = useState([]);
  const [quizData, setQuizData]       = useState(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [wordModal, setWordModal]     = useState(null);
  const [nudge, setNudge]             = useState(false);
  const [stagnant, setStagnant]       = useState(0);
  const [notif, setNotif]             = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const nudgeRef = useRef(null);

  const notify = useCallback((msg, type = "success") => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3200);
  }, []);

  // Fetch vocab & history from backend on mount
  useEffect(() => {
    const sid = localStorage.getItem("nl_session") || user._id;
    apiFetch(`/vocabulary/${sid}`).then(d => setVocab(d.data || [])).catch(() => {});
    apiFetch(`/history/${sid}`).then(d => setHistory(d.data || [])).catch(() => {});
  }, [user._id]);

  // ADHD nudge timer
  useEffect(() => {
    if (profile !== "adhd" || !processed) return;
    clearInterval(nudgeRef.current);
    nudgeRef.current = setInterval(() => {
      setStagnant(t => { if (t >= 45) { setNudge(true); return 0; } return t + 1; });
    }, 1000);
    return () => clearInterval(nudgeRef.current);
  }, [profile, processed, chunkIdx]);

  const resetNudge = () => { setStagnant(0); setNudge(false); };

  /* ── Process text ── */
  const processText = async () => {
    if (inputText.trim().length < 100) { notify("Enter at least 100 characters.", "error"); return; }
    setIsProcessing(true);
    setShowInput(false);
    try {
      const result = await callAI("process", { text: inputText });
      const data = result.data;
      setProcessed(data);
      setChunkIdx(0);
      // Save to history
      const sid = localStorage.getItem("nl_session") || user._id;
      const hEntry = { sessionId: sid, subject: data.subject, summary: data.summary, keywords: data.keywords, actionItems: data.actionItems, difficulty: data.difficulty, wordCount: inputText.split(/\s+/).length, profile };
      apiFetch("/history", { method: "POST", body: JSON.stringify(hEntry) })
        .then(d => setHistory(h => [d.data, ...h]))
        .catch(() => setHistory(h => [{ ...hEntry, _id: Date.now(), createdAt: new Date() }, ...h]));
      notify("✨ Text processed successfully!");
    } catch (e) {
      const msg = e.message || "";
      if (msg.includes("OPENROUTER_API_KEY") || msg.includes("not set")) {
        notify("⚠️ Set OPENROUTER_API_KEY in backend/.env then restart backend!", "error");
      } else if (msg.includes("fetch") || msg.includes("connect") || msg.includes("Failed")) {
        notify("⚠️ Backend not running! Open terminal: cd backend && npm run dev", "error");
      } else if (msg.includes("OpenRouter")) {
        notify("⚠️ " + msg, "error");
      } else {
        notify("❌ Failed: " + msg, "error");
      }
      setShowInput(true);
    }
    setIsProcessing(false);
  };

  /* ── Word click ── */
  const handleWord = async (w) => {
    const clean = w.replace(/[^a-zA-Z]/g, "");
    if (clean.length < 4) return;
    setWordModal(clean);
  };

  const handleWordSave = useCallback((def) => {
    const sid = localStorage.getItem("nl_session") || user._id;
    const payload = { sessionId: sid, word: def.word, definition: def.definition, partOfSpeech: def.partOfSpeech, example: def.example };
    apiFetch("/vocabulary", { method: "POST", body: JSON.stringify(payload) })
      .then(d => setVocab(v => { if (v.find(x => x.word === def.word.toLowerCase())) return v; return [d.data, ...v]; }))
      .catch(() => setVocab(v => { if (v.find(x => x.word === def.word.toLowerCase())) return v; return [{ ...payload, _id: Date.now() }, ...v]; }));
  }, [user._id]);

  /* ── Quiz ── */
  const generateQuiz = async () => {
    if (!processed) return;
    setQuizLoading(true); setQuizAnswers({}); setQuizSubmitted(false);
    try {
      const result = await callAI("quiz", { summary: processed.summary, keywords: processed.keywords, subject: processed.subject });
      setQuizData(result.data);
    } catch { notify("Quiz generation failed.", "error"); }
    setQuizLoading(false);
  };

  /* ── Export PDF — pure browser, no backend needed ── */
  const exportPDF = () => {
    if (!processed) { notify("Process text first!", "error"); return; }
    try {
      const lines = [];
      lines.push("NEUROLEARN — LEARNING SUMMARY");
      lines.push("=".repeat(50));
      lines.push("");
      lines.push("SUBJECT: " + (processed.subject || "Unknown"));
      lines.push("DIFFICULTY: " + (processed.difficulty || ""));
      lines.push("DATE: " + new Date().toLocaleDateString());
      lines.push("");
      lines.push("-".repeat(50));
      lines.push("SUMMARY");
      lines.push("-".repeat(50));
      lines.push(processed.summary || "");
      lines.push("");
      lines.push("-".repeat(50));
      lines.push("KEY TERMS");
      lines.push("-".repeat(50));
      lines.push((processed.keywords || []).join(", "));
      lines.push("");
      lines.push("-".repeat(50));
      lines.push("KEY TAKEAWAYS");
      lines.push("-".repeat(50));
      (processed.actionItems || []).forEach((item, i) => lines.push(`${i + 1}. ${item}`));
      lines.push("");
      lines.push("-".repeat(50));
      lines.push("SIMPLIFIED SECTIONS");
      lines.push("-".repeat(50));
      (processed.chunks || []).forEach((c, i) => {
        lines.push("");
        lines.push(`${i + 1}. ${c.title}`);
        lines.push(c.content);
      });
      if (vocab.length > 0) {
        lines.push("");
        lines.push("-".repeat(50));
        lines.push(`VOCABULARY (${vocab.length} words)`);
        lines.push("-".repeat(50));
        vocab.forEach(v => {
          lines.push(`• ${v.word} (${v.partOfSpeech || ""}): ${v.definition}`);
          if (v.example) lines.push(`  Example: "${v.example}"`);
        });
      }
      lines.push("");
      lines.push("Generated by NeuroLearn — Adaptive Learning Platform");

      const text = lines.join("\n");
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `neurolearn-${(processed.subject || "summary").replace(/\s+/g, "-")}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notify("📄 Summary downloaded!");
    } catch (e) { notify("Export failed: " + e.message, "error"); }
  };

  /* ── Tooltip state for hover definitions ── */
  const [tooltip, setTooltip] = useState(null); // {word, def, x, y}
  const tooltipTimer = useRef(null);

  const handleWordHover = async (w, e) => {
    const clean = w.replace(/[^a-zA-Z]/g, "");
    if (clean.length < 4) return;
    const rect = e.target.getBoundingClientRect();
    // Show loading tooltip
    setTooltip({ word: clean, def: "Loading...", x: rect.left + window.scrollX, y: rect.top + window.scrollY - 10 });
    clearTimeout(tooltipTimer.current);
    tooltipTimer.current = setTimeout(async () => {
      try {
        const result = await callAI("define", { word: clean });
        const d = result.data;
        setTooltip(t => t?.word === clean ? { ...t, def: d.definition, pos: d.partOfSpeech, example: d.example } : t);
        handleWordSave(d);
      } catch {
        setTooltip(t => t?.word === clean ? { ...t, def: "Definition unavailable." } : t);
      }
    }, 600); // wait 600ms before fetching
  };

  /* ── Render clickable+hoverable words ── */
  const CWords = ({ text }) => text ? (
    <span>{text.split(" ").map((w, i) => (
      <span
        key={i}
        className="cword"
        onClick={() => handleWord(w)}
        onMouseEnter={(e) => handleWordHover(w, e)}
        onMouseLeave={() => { clearTimeout(tooltipTimer.current); setTooltip(null); }}
        style={{ marginRight: 4, cursor: "pointer" }}
      >{w}</span>
    ))}</span>
  ) : null;

  const chunks = processed?.chunks || [];
  const ps = {
    default:  { font: "'Lexend',sans-serif", size: "15px", line: "1.75", spacing: "normal", color: "#cbd5e1" },
    dyslexia: { font: "'OpenDyslexic','Lexend',sans-serif", size: "17px", line: "2.1", spacing: "0.1em", color: "#fef3c7" },
    adhd:     { font: "'Lexend',sans-serif", size: "16px", line: "1.85", spacing: "0.02em", color: "#c7d2fe" },
  }[profile];

  const quizScore = quizSubmitted && quizData ? quizData.filter((q, i) => quizAnswers[i] === q.correct).length : null;

  const NAV = [
    { id: "learn",      label: "Learn",      icon: "book" },
    { id: "quiz",       label: "Quiz",       icon: "quiz" },
    { id: "vocabulary", label: "Vocabulary", icon: "vocab" },
    { id: "history",    label: "History",    icon: "history" },
  ];

  /* ── LAYOUT ── */
  return (
    <div style={{ display: "flex", minHeight: "100vh", position: "relative" }}>
      <Ambient />
      {notif && <Notif msg={notif.msg} type={notif.type} />}

      {/* ══ SIDEBAR ══════════════════════════════════════════════════════════ */}
      {(profile !== "adhd" || !processed) && (
        <aside className="glass" style={{
          width: sidebarCollapsed ? 64 : 228,
          minHeight: "100vh",
          display: "flex", flexDirection: "column",
          padding: sidebarCollapsed ? "24px 10px" : "24px 14px",
          borderRight: "1px solid rgba(255,255,255,.07)",
          position: "sticky", top: 0, height: "100vh",
          transition: "width .2s", zIndex: 10, flexShrink: 0,
          borderRadius: 0,
        }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32, paddingLeft: sidebarCollapsed ? 4 : 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🧠</div>
            {!sidebarCollapsed && <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 16, color: "#f1f5f9", letterSpacing: "-.02em" }}>NeuroLearn</span>}
          </div>

          {/* Nav */}
          <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            {processed && NAV.map(n => (
              <button key={n.id} className={`sidebar-item ${activeTab === n.id ? "active" : ""}`} onClick={() => setActiveTab(n.id)} style={{ justifyContent: sidebarCollapsed ? "center" : "flex-start" }} title={sidebarCollapsed ? n.label : ""}>
                <Icon name={n.icon} size={17} />
                {!sidebarCollapsed && n.label}
              </button>
            ))}
            {!processed && (
              <div style={{ padding: "8px 14px", fontSize: 12, color: "#334155", lineHeight: 1.6 }}>
                {!sidebarCollapsed && "Process a text to unlock all learning tools."}
              </div>
            )}
          </nav>

          {/* Collapse btn */}
          <button className="btn-g" style={{ borderRadius: 8, marginBottom: 12, justifyContent: "center", display: "flex" }} onClick={() => setSidebarCollapsed(v => !v)}>
            {sidebarCollapsed ? "→" : "←"}
          </button>

          {/* User card */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,.07)", paddingTop: 14 }}>
            {!sidebarCollapsed ? (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
                  <div style={{ fontSize: 11, color: "#475569", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.email}</div>
                </div>
                <button className="btn-g" style={{ padding: "4px 6px" }} title="Logout" onClick={onLogout}><Icon name="logout" size={14} /></button>
              </div>
            ) : (
              <button className="btn-g" style={{ width: "100%", justifyContent: "center" }} onClick={onLogout} title="Logout"><Icon name="logout" size={16} /></button>
            )}
          </div>
        </aside>
      )}

      {/* ══ MAIN ═════════════════════════════════════════════════════════════ */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh", position: "relative", zIndex: 1 }}>

        {/* ── Top Header ── */}
        <header className="glass" style={{ padding: "14px 28px", borderBottom: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 9, borderRadius: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* ADHD mode: show logo here */}
            {profile === "adhd" && processed && (
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🧠</div>
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 15, color: "#f1f5f9" }}>NeuroLearn</span>
                <span className="badge badge-g" style={{ fontSize: 10 }}>⚡ Focus Mode</span>
              </div>
            )}
            {processed && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>{processed.subject}</span>
                <span className={`badge ${processed.difficulty === "beginner" ? "badge-g" : processed.difficulty === "advanced" ? "badge-r" : "badge-a"}`}>{processed.difficulty}</span>
              </div>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Profile toggles */}
            <div style={{ display: "flex", gap: 6, marginRight: 8 }}>
              {[["default","🎓 Standard"],["dyslexia","👁 Dyslexia"],["adhd","⚡ ADHD"]].map(([id, label]) => (
                <button key={id} className={`prof-btn prof-${id} ${profile === id ? "active" : ""}`} onClick={() => { setProfile(id); resetNudge(); }}>{label}</button>
              ))}
            </div>
            {processed && <>
              <button className="btn btn-s" style={{ gap: 6, padding: "7px 14px", fontSize: 13 }} onClick={() => { setShowInput(true); setProcessed(null); setQuizData(null); setActiveTab("learn"); }}>
                <Icon name="plus" size={13} /> New Text
              </button>
              <button className="btn btn-s" style={{ gap: 6, padding: "7px 14px", fontSize: 13 }} onClick={exportPDF}>
                <Icon name="download" size={13} /> Export PDF
              </button>
            </>}
            {(profile === "adhd" && processed) && (
              <button className="btn btn-s" style={{ fontSize: 12, padding: "6px 12px" }} onClick={onLogout}>Logout</button>
            )}
          </div>
        </header>

        {/* ── Body ── */}
        <main style={{ flex: 1, padding: "30px 32px", maxWidth: 880, width: "100%", margin: "0 auto" }}>

          {/* ════ INPUT VIEW ════ */}
          {showInput && !processed && (
            <div className="au">
              {/* Hero */}
              <div style={{ textAlign: "center", marginBottom: 44 }}>
                <div className="au" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 16px", borderRadius: 999, background: "rgba(99,102,241,.12)", border: "1px solid rgba(99,102,241,.25)", color: "#a5b4fc", fontSize: 12.5, fontWeight: 600, marginBottom: 20 }}>
                  <Icon name="sparkle" size={13} color="#a5b4fc" /> AI-Powered Adaptive Learning
                </div>
                <h1 className="au1" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, lineHeight: 1.15, color: "#f1f5f9", marginBottom: 14, letterSpacing: "-.03em" }}>
                  Welcome back, {user.name.split(" ")[0]}! 👋
                </h1>
                <p className="au2" style={{ color: "#64748b", fontSize: 15, maxWidth: 500, margin: "0 auto" }}>Paste any complex educational text below. Our AI will simplify, structure, and adapt it to your learning profile.</p>
              </div>

              {/* Stats row */}
              <div className="au3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 32 }}>
                {[
                  { label: "Sessions", value: history.length || user.totalSessions || 0, icon: "chart", color: "#818cf8" },
                  { label: "Vocabulary", value: vocab.length, icon: "vocab", color: "#34d399" },
                  { label: "Learning Streak", value: `${user.streak || 0} days`, icon: "flame", color: "#f472b6" },
                ].map(s => (
                  <div key={s.label} className="stat-card glass-sm" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name={s.icon} size={18} color={s.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Syne',sans-serif" }}>{s.value}</div>
                      <div style={{ fontSize: 12, color: "#475569" }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Feature Buttons */}
              <div className="au3" style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 12, color: "#475569", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600, marginBottom: 10 }}>Quick Actions</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>

                  {/* AI Simplification — scrolls to textarea and focuses */}
                  <button onClick={() => { document.querySelector("textarea")?.focus(); document.querySelector("textarea")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: "rgba(99,102,241,.15)", border: "1px solid rgba(99,102,241,.35)", fontSize: 12.5, color: "#a5b4fc", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.target.style.background="rgba(99,102,241,.28)"}
                    onMouseLeave={e => e.target.style.background="rgba(99,102,241,.15)"}>
                    ✨ AI Simplification
                  </button>

                  {/* Dyslexia Mode */}
                  <button onClick={() => { setProfile("dyslexia"); notify("👁 Dyslexia Mode ON — paste text and click Adapt & Learn", "info"); }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: profile === "dyslexia" ? "rgba(245,158,11,.3)" : "rgba(245,158,11,.1)", border: `1px solid ${profile === "dyslexia" ? "#f59e0b" : "rgba(245,158,11,.3)"}`, fontSize: 12.5, color: "#fcd34d", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(245,158,11,.28)"}
                    onMouseLeave={e => e.currentTarget.style.background=profile==="dyslexia"?"rgba(245,158,11,.3)":"rgba(245,158,11,.1)"}>
                    🎯 Dyslexia Mode {profile === "dyslexia" ? "✓" : ""}
                  </button>

                  {/* ADHD Focus */}
                  <button onClick={() => { setProfile("adhd"); notify("⚡ ADHD Focus Mode ON — paste text and click Adapt & Learn", "info"); }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: profile === "adhd" ? "rgba(16,185,129,.3)" : "rgba(16,185,129,.1)", border: `1px solid ${profile === "adhd" ? "#10b981" : "rgba(16,185,129,.3)"}`, fontSize: 12.5, color: "#6ee7b7", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(16,185,129,.28)"}
                    onMouseLeave={e => e.currentTarget.style.background=profile==="adhd"?"rgba(16,185,129,.3)":"rgba(16,185,129,.1)"}>
                    ⚡ ADHD Focus {profile === "adhd" ? "✓" : ""}
                  </button>

                  {/* Smart Quiz — process text first then jump to quiz */}
                  <button onClick={() => {
                      if (!processed) { notify("📝 First paste text and click Adapt & Learn, then quiz will be available!", "info"); document.querySelector("textarea")?.scrollIntoView({ behavior: "smooth", block: "center" }); }
                      else { setActiveTab("quiz"); generateQuiz(); }
                    }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: "rgba(236,72,153,.12)", border: "1px solid rgba(236,72,153,.3)", fontSize: 12.5, color: "#f9a8d4", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(236,72,153,.25)"}
                    onMouseLeave={e => e.currentTarget.style.background="rgba(236,72,153,.12)"}>
                    📝 Smart Quiz
                  </button>

                  {/* Word Definitions */}
                  <button onClick={() => {
                      if (!processed) { notify("📖 First process text, then click any word to get its definition!", "info"); }
                      else { notify("📖 Click any word in the text to see its definition!", "info"); }
                    }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: "rgba(139,92,246,.12)", border: "1px solid rgba(139,92,246,.3)", fontSize: 12.5, color: "#c4b5fd", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(139,92,246,.25)"}
                    onMouseLeave={e => e.currentTarget.style.background="rgba(139,92,246,.12)"}>
                    📖 Word Definitions
                  </button>

                  {/* PDF Export */}
                  <button onClick={() => {
                      if (!processed) { notify("📄 First process text, then export as PDF!", "info"); }
                      else { exportPDF(); }
                    }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: "rgba(239,68,68,.12)", border: "1px solid rgba(239,68,68,.3)", fontSize: 12.5, color: "#fca5a5", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(239,68,68,.25)"}
                    onMouseLeave={e => e.currentTarget.style.background="rgba(239,68,68,.12)"}>
                    📄 PDF Export
                  </button>

                  {/* MongoDB Storage */}
                  <button onClick={() => {
                      if (!processed) { notify("🗄️ Process text first — vocab & history auto-save to MongoDB!", "info"); }
                      else { setActiveTab("vocabulary"); }
                    }}
                    style={{ padding: "7px 14px", borderRadius: 999, background: "rgba(34,197,94,.1)", border: "1px solid rgba(34,197,94,.3)", fontSize: 12.5, color: "#86efac", cursor: "pointer", fontFamily: "'Lexend',sans-serif", fontWeight: 500, transition: "all .18s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(34,197,94,.22)"}
                    onMouseLeave={e => e.currentTarget.style.background="rgba(34,197,94,.1)"}>
                    🗄️ MongoDB Storage
                  </button>

                </div>
              </div>

              {/* Input card */}
              <div className="au4 glass" style={{ borderRadius: 18, padding: 26 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: ".06em" }}>Educational Text</label>
                  <span style={{ fontSize: 12, color: "#334155" }}>{inputText.split(/\s+/).filter(Boolean).length} words</span>
                </div>
                <textarea className="inp" value={inputText} onChange={e => setInputText(e.target.value)} rows={11} placeholder="Paste complex academic text here (min. 100 words)..." />
                <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 10 }}>
                  <button className="btn btn-s" onClick={() => setInputText("")}>Clear</button>
                  <button className="btn btn-p" onClick={processText} disabled={isProcessing} style={{ padding: "11px 28px", fontSize: 14.5 }}>
                    {isProcessing ? <><div className="spinner" />Processing…</> : "✨ Adapt & Learn →"}
                  </button>
                </div>
              </div>

              {isProcessing && (
                <div style={{ textAlign: "center", marginTop: 24 }}>
                  <div style={{ animation: "pulse 1.5s ease infinite", color: "#818cf8", fontSize: 13.5 }}>🤖 Claude is analysing and simplifying your text…</div>
                  <div className="progress-bar" style={{ maxWidth: 260, margin: "12px auto 0" }}><div className="progress-fill" style={{ width: "65%" }} /></div>
                </div>
              )}
            </div>
          )}

          {/* ════ LEARN TAB ════ */}
          {processed && activeTab === "learn" && (
            <div className={profile === "dyslexia" ? "dyslexia-mode" : ""}>

              {/* Summary */}
              <div className="au glass" style={{ borderRadius: 16, padding: "22px 24px", marginBottom: 18 }}>
                <div style={{ fontSize: 11, color: "#818cf8", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 700, marginBottom: 10 }}>✨ AI Summary</div>
                <p style={{ fontFamily: ps.font, fontSize: ps.size, lineHeight: ps.line, letterSpacing: ps.spacing, color: ps.color }}>
                  <CWords text={processed.summary} />
                </p>
              </div>

              {/* Keywords + Takeaways row */}
              {profile !== "adhd" && (
                <div className="au1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
                  <div className="glass" style={{ borderRadius: 14, padding: "18px 20px" }}>
                    <div style={{ fontSize: 11, color: "#8b5cf6", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 700, marginBottom: 10 }}>🔑 Keywords <span style={{ color: "#334155", fontSize: 10, fontWeight: 400 }}>(click to define)</span></div>
                    <div>{processed.keywords?.map((kw, i) => <span key={i} className="kw" onClick={() => handleWord(kw)}>{kw}</span>)}</div>
                  </div>
                  <div className="glass" style={{ borderRadius: 14, padding: "18px 20px" }}>
                    <div style={{ fontSize: 11, color: "#10b981", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 700, marginBottom: 10 }}>✅ Takeaways</div>
                    {processed.actionItems?.map((item, i) => (
                      <div key={i} className="action-row"><span style={{ fontWeight: 700, fontSize: 13, minWidth: 18 }}>{i + 1}.</span><span style={{ fontSize: 13 }}>{item}</span></div>
                    ))}
                  </div>
                </div>
              )}

              {/* Chunks */}
              <div className="au2 glass" style={{ borderRadius: 16, padding: "20px 24px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: "#ec4899", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 700 }}>
                    {profile === "adhd" ? `📌 Section ${chunkIdx + 1} / ${chunks.length}` : "📖 Simplified Sections"}
                  </div>
                  {profile === "adhd" && <div className="progress-bar" style={{ width: 110 }}><div className="progress-fill" style={{ width: `${((chunkIdx + 1) / chunks.length) * 100}%` }} /></div>}
                </div>

                {profile === "adhd" ? (
                  chunks[chunkIdx] && (
                    <div>
                      <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 700, color: "#a5b4fc", marginBottom: 12 }}>{chunks[chunkIdx].title}</h3>
                      <p style={{ fontFamily: ps.font, fontSize: ps.size, lineHeight: ps.line, color: ps.color }}>
                        <CWords text={chunks[chunkIdx].content} />
                      </p>
                      <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
                        <button className="btn btn-s" disabled={chunkIdx === 0} onClick={() => { setChunkIdx(i => i - 1); resetNudge(); }}>← Prev</button>
                        {chunkIdx < chunks.length - 1
                          ? <button className="btn btn-p" onClick={() => { setChunkIdx(i => i + 1); resetNudge(); }}>Next →</button>
                          : <button className="btn btn-green" onClick={() => { setActiveTab("quiz"); setProfile("default"); generateQuiz(); }}>Take Quiz 🎉</button>}
                      </div>
                    </div>
                  )
                ) : (
                  chunks.map((c, i) => (
                    <div key={i} className="chunk-card">
                      <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 9 }}>
                        {profile === "dyslexia" && <div style={{ width: 4, height: 18, borderRadius: 2, background: "#f59e0b", flexShrink: 0 }} />}
                        <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14.5, fontWeight: 700, color: "#a5b4fc" }}>{c.title}</h3>
                      </div>
                      <p style={{ fontFamily: ps.font, fontSize: ps.size, lineHeight: ps.line, letterSpacing: ps.spacing, color: ps.color }}>
                        <CWords text={c.content} />
                      </p>
                    </div>
                  ))
                )}
              </div>

              {profile === "dyslexia" && (
                <div className="au3" style={{ marginTop: 14, padding: "12px 16px", borderRadius: 11, background: "rgba(245,158,11,.07)", border: "1px solid rgba(245,158,11,.18)", fontSize: 12.5, color: "#fcd34d" }}>
                  💡 <strong>Dyslexia Mode Active</strong> — OpenDyslexic font · High contrast · Wide spacing · Click any word to define it
                </div>
              )}

              {/* Quick quiz CTA */}
              {profile !== "adhd" && (
                <div className="au3" style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button className="btn btn-s" onClick={() => { setActiveTab("quiz"); generateQuiz(); }}>🧩 Generate Quiz →</button>
                </div>
              )}
            </div>
          )}

          {/* ════ QUIZ TAB ════ */}
          {processed && activeTab === "quiz" && (
            <div className="au">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 21, fontWeight: 800, color: "#f1f5f9" }}>🧩 Knowledge Quiz</h2>
                <button className="btn btn-s" onClick={() => { generateQuiz(); }} disabled={quizLoading} style={{ fontSize: 13 }}>
                  {quizLoading ? <><div className="spinner" />Generating…</> : "↺ New Quiz"}
                </button>
              </div>

              {!quizData && !quizLoading && (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ fontSize: 52, marginBottom: 16 }}>🧩</div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, color: "#f1f5f9", marginBottom: 8 }}>Test Your Knowledge</h3>
                  <p style={{ color: "#64748b", marginBottom: 24 }}>Generate a 5-question quiz based on what you just learned.</p>
                  <button className="btn btn-p" onClick={generateQuiz} style={{ padding: "12px 32px", fontSize: 15 }}>Generate Quiz →</button>
                </div>
              )}

              {quizLoading && (
                <div style={{ textAlign: "center", padding: 60, color: "#8b5cf6" }}>
                  <div className="spinner" style={{ width: 28, height: 28, margin: "0 auto 14px" }} />
                  <div>Crafting questions…</div>
                </div>
              )}

              {quizData && !quizLoading && (
                <>
                  {quizSubmitted && (
                    <div className="glass" style={{ borderRadius: 16, padding: 22, marginBottom: 24, textAlign: "center" }}>
                      <div style={{ fontSize: 36, marginBottom: 8 }}>{quizScore >= 4 ? "🎉" : quizScore >= 3 ? "👍" : "📚"}</div>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>{quizScore}/{quizData.length} Correct</div>
                      <div style={{ color: "#64748b", fontSize: 13.5, marginTop: 4 }}>{quizScore === quizData.length ? "Perfect score! 🌟" : quizScore >= 3 ? "Great job!" : "Keep studying — you've got this!"}</div>
                      <button className="btn btn-s" style={{ marginTop: 14 }} onClick={() => { setQuizData(null); setQuizAnswers({}); setQuizSubmitted(false); }}>Try Again</button>
                    </div>
                  )}
                  {quizData.map((q, qi) => (
                    <div key={qi} className="glass" style={{ borderRadius: 15, padding: "22px 24px", marginBottom: 14 }}>
                      <div style={{ fontSize: 11, color: "#6366f1", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 8 }}>Question {qi + 1}</div>
                      <p style={{ fontSize: 15, fontWeight: 600, color: "#f1f5f9", marginBottom: 16, lineHeight: 1.55 }}>{q.question}</p>
                      {q.options.map((opt, oi) => {
                        let cls = "qopt";
                        if (quizAnswers[qi] === oi) cls += " sel";
                        if (quizSubmitted) {
                          if (oi === q.correct) cls = "qopt correct";
                          else if (quizAnswers[qi] === oi) cls = "qopt wrong";
                        }
                        return <button key={oi} className={cls} disabled={quizSubmitted} onClick={() => setQuizAnswers(a => ({ ...a, [qi]: oi }))}>{opt}</button>;
                      })}
                      {quizSubmitted && <div style={{ marginTop: 10, padding: "9px 13px", borderRadius: 8, background: "rgba(99,102,241,.1)", fontSize: 12.5, color: "#a5b4fc" }}>💡 {q.explanation}</div>}
                    </div>
                  ))}
                  {!quizSubmitted && (
                    <div style={{ textAlign: "center" }}>
                      <button className="btn btn-p" disabled={Object.keys(quizAnswers).length < quizData.length} onClick={() => setQuizSubmitted(true)} style={{ padding: "12px 32px", fontSize: 14.5 }}>
                        Submit ({Object.keys(quizAnswers).length}/{quizData.length})
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ════ VOCABULARY TAB ════ */}
          {processed && activeTab === "vocabulary" && (
            <div className="au">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 21, fontWeight: 800, color: "#f1f5f9" }}>📖 Vocabulary <span style={{ fontSize: 15, color: "#475569", fontWeight: 400 }}>({vocab.length} words)</span></h2>
                <span style={{ fontSize: 12.5, color: "#475569" }}>Click any word in text to save its definition</span>
              </div>
              {vocab.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#334155" }}>
                  <div style={{ fontSize: 40, marginBottom: 14 }}>📖</div>
                  <p style={{ color: "#475569" }}>No words saved yet. Click any word in the text to define and save it.</p>
                </div>
              ) : vocab.map((v, i) => (
                <div key={i} className="vocab-row">
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 17, fontWeight: 700, color: "#c4b5fd" }}>{v.word}</span>
                    {v.partOfSpeech && <span className="badge badge-p" style={{ fontSize: 10 }}>{v.partOfSpeech}</span>}
                    <span style={{ fontSize: 11, color: "#334155", marginLeft: "auto" }}>{v.createdAt ? new Date(v.createdAt).toLocaleDateString() : "Today"}</span>
                    <button className="btn-danger btn" style={{ padding: "4px 10px", fontSize: 11 }} onClick={() => {
                      const sid = localStorage.getItem("nl_session") || user._id;
                      apiFetch(`/vocabulary/${sid}/${v.word}`, { method: "DELETE" }).catch(() => {});
                      setVocab(prev => prev.filter(x => x.word !== v.word));
                    }}><Icon name="trash" size={11} /></button>
                  </div>
                  <p style={{ fontSize: 13.5, color: "#94a3b8", lineHeight: 1.6 }}>{v.definition}</p>
                  {v.example && <p style={{ fontSize: 12.5, color: "#475569", marginTop: 5, fontStyle: "italic" }}>"{v.example}"</p>}
                </div>
              ))}
            </div>
          )}

          {/* ════ HISTORY TAB ════ */}
          {processed && activeTab === "history" && (
            <div className="au">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 21, fontWeight: 800, color: "#f1f5f9" }}>🕐 Session History</h2>
                <button className="btn btn-s" style={{ fontSize: 13 }} onClick={exportPDF}><Icon name="download" size={13} /> Export PDF</button>
              </div>
              {history.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ fontSize: 40, marginBottom: 14 }}>🕐</div>
                  <p style={{ color: "#475569" }}>No session history yet.</p>
                </div>
              ) : history.map((h, i) => (
                <div key={h._id || i} className="hist-row" onClick={() => { notify(`Loaded: ${h.subject}`, "info"); }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: "#f1f5f9" }}>{h.subject}</span>
                    {i === 0 && <span className="badge badge-g" style={{ fontSize: 10 }}>Current</span>}
                    <span className={`badge ${h.difficulty === "beginner" ? "badge-g" : h.difficulty === "advanced" ? "badge-r" : "badge-a"}`} style={{ fontSize: 10 }}>{h.difficulty}</span>
                    <span style={{ fontSize: 11, color: "#334155", marginLeft: "auto" }}>
                      {h.wordCount || 0} words · {h.createdAt ? new Date(h.createdAt).toLocaleDateString() : "Today"}
                    </span>
                    <button className="btn-danger btn" style={{ padding: "4px 10px", fontSize: 11 }} onClick={e => { e.stopPropagation(); const sid = localStorage.getItem("nl_session") || user._id; apiFetch(`/history/${sid}/${h._id}`, { method: "DELETE" }).catch(() => {}); setHistory(prev => prev.filter(x => x._id !== h._id)); }}>
                      <Icon name="trash" size={11} />
                    </button>
                  </div>
                  <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.55 }}>{h.summary?.slice(0, 140)}…</p>
                  {h.quizScores?.length > 0 && (
                    <div style={{ marginTop: 8, fontSize: 12, color: "#475569" }}>
                      🧩 Best quiz: {Math.max(...h.quizScores.map(s => s.score))}/{h.quizScores[0]?.total}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

        </main>
      </div>

      {/* ── Word Hover Tooltip ── */}
      {tooltip && (
        <div style={{
          position: "fixed",
          left: Math.min(tooltip.x, window.innerWidth - 300),
          top: tooltip.y - 90,
          zIndex: 9999,
          background: "linear-gradient(135deg,rgba(26,10,62,.98),rgba(15,10,30,.98))",
          border: "1px solid rgba(139,92,246,.4)",
          borderRadius: 14,
          padding: "12px 16px",
          maxWidth: 280,
          boxShadow: "0 12px 40px rgba(0,0,0,.6)",
          pointerEvents: "none",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: "#c4b5fd" }}>{tooltip.word}</span>
            {tooltip.pos && <span style={{ fontSize: 10, color: "#6366f1", background: "rgba(99,102,241,.2)", padding: "2px 7px", borderRadius: 99, fontWeight: 600, textTransform: "uppercase" }}>{tooltip.pos}</span>}
          </div>
          <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.55, margin: 0 }}>{tooltip.def}</p>
          {tooltip.example && <p style={{ fontSize: 11.5, color: "#64748b", fontStyle: "italic", marginTop: 5 }}>"{tooltip.example}"</p>}
          <div style={{ fontSize: 10, color: "#334155", marginTop: 6 }}>💡 Click to save to vocabulary</div>
          {/* Arrow */}
          <div style={{ position: "absolute", bottom: -7, left: 20, width: 13, height: 13, background: "rgba(26,10,62,.98)", border: "1px solid rgba(139,92,246,.4)", borderTop: "none", borderLeft: "none", transform: "rotate(45deg)" }} />
        </div>
      )}

      {/* ADHD Nudge */}
      {nudge && profile === "adhd" && (
        <div className="nudge">
          <div style={{ fontWeight: 700, marginBottom: 6 }}>⚡ Still here?</div>
          <div style={{ fontSize: 13, opacity: .9, marginBottom: 12 }}>You've been on this section a while. Ready to move on?</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-p" style={{ fontSize: 12, padding: "6px 14px" }} onClick={() => { setChunkIdx(i => Math.min(i + 1, chunks.length - 1)); resetNudge(); }}>Next Section →</button>
            <button className="btn btn-s" style={{ fontSize: 12, padding: "6px 12px" }} onClick={resetNudge}>Stay Here</button>
          </div>
        </div>
      )}

      {/* Word Modal */}
      {wordModal && (
        <WordModal word={wordModal} onClose={() => setWordModal(null)} onSave={handleWordSave} />
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("nl_token");
    if (!token) { setChecking(false); return; }
    apiFetch("/auth/me")
      .then(d => { setUser(d.user); setChecking(false); })
      .catch(() => { localStorage.removeItem("nl_token"); setChecking(false); });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("nl_token");
    setUser(null);
  };

  if (checking) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#06040f" }}>
      <Ambient />
      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>🧠</div>
        <div className="spinner" style={{ width: 26, height: 26, margin: "0 auto" }} />
        <div style={{ color: "#475569", fontSize: 13, marginTop: 12 }}>Loading NeuroLearn…</div>
      </div>
    </div>
  );

  return user
    ? <Dashboard user={user} onLogout={handleLogout} />
    : <AuthPage onAuth={setUser} />;
}
