const fs = require('fs');

const rawHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CLA 2 – Environmental Science | SRMIST Trichy</title>
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>
:root {
  --srm-blue: #003087;
  --srm-gold: #C8972A;
  --srm-dark: #001A4D;
  --srm-light: #EBF0FB;
  --srm-mid: #6B85C2;
  --green: #1A8754;
  --green-light: #D1FAE5;
  --red: #C0392B;
  --red-light: #FEE2E2;
  --amber: #D97706;
  --white: #FFFFFF;
  --gray-50: #F8F9FC;
  --gray-100: #F1F4F9;
  --gray-200: #DDE3EE;
  --gray-400: #8B9DC3;
  --gray-600: #4A5568;
  --gray-800: #1A2340;
  --shadow-card: 0 2px 24px rgba(0,48,135,0.10), 0 1px 4px rgba(0,0,0,0.06);
  --shadow-elevated: 0 8px 40px rgba(0,48,135,0.18), 0 2px 8px rgba(0,0,0,0.08);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:var(--gray-50);color:var(--gray-800);min-height:100vh}

/* ── PAGE SYSTEM ── */
.page{display:none;min-height:100vh}
.page.active{display:flex;flex-direction:column}

/* ── SHARED HEADER BAND ── */
.srm-header{
  background:var(--srm-blue);
  color:#fff;
  padding:0.9rem 2rem;
  display:flex;align-items:center;gap:1.4rem;
  border-bottom:3px solid var(--srm-gold);
}
.srm-logo-circle{
  width:60px;height:60px;border-radius:50%;
  background:#fff;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;
  box-shadow:0 0 0 3px rgba(200,151,42,0.5);
  overflow:hidden;
  font-size:0.55rem;font-weight:700;color:var(--srm-blue);
  text-align:center;line-height:1.2;letter-spacing:0.02em;
}
.srm-logo-inner{
  width:54px;height:54px;border-radius:50%;
  background:linear-gradient(145deg,var(--srm-blue),var(--srm-dark));
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:4px;
}
.srm-logo-text{font-size:0.48rem;color:#fff;font-weight:700;letter-spacing:0.05em;text-align:center;line-height:1.3}
.srm-logo-sub{font-size:0.38rem;color:var(--srm-gold);font-weight:600;letter-spacing:0.03em;text-align:center;margin-top:2px}
.srm-header-text h1{font-family:'EB Garamond',serif;font-size:1.15rem;font-weight:700;letter-spacing:0.01em}
.srm-header-text p{font-size:0.78rem;opacity:0.75;margin-top:1px}
.srm-header-text .tagline{font-size:0.7rem;opacity:0.6;font-style:italic;margin-top:2px}

/* ── WELCOME PAGE ── */
#welcome{
  background:linear-gradient(160deg, var(--srm-dark) 0%, #002080 55%, #0038C8 100%);
  align-items:center;justify-content:center;padding:2rem;
  position:relative;overflow:hidden;
}
#welcome::before{
  content:'';position:absolute;inset:0;
  background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.welcome-card{
  background:#fff;
  border-radius:20px;
  box-shadow:var(--shadow-elevated);
  max-width:540px;width:100%;
  overflow:hidden;
  animation:slideUp 0.7s cubic-bezier(0.22,1,0.36,1);
  position:relative;z-index:1;
}
.welcome-card-header{
  background:var(--srm-blue);
  padding:2rem 2.5rem 1.5rem;
  text-align:center;
  position:relative;
}
.welcome-card-header::after{
  content:'';position:absolute;bottom:-1px;left:0;right:0;height:4px;
  background:linear-gradient(90deg,var(--srm-gold),#F0C040,var(--srm-gold));
}
.welcome-logo-wrap{
  width:88px;height:88px;border-radius:50%;
  background:#fff;
  margin:0 auto 1rem;
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 0 0 4px rgba(200,151,42,0.4),0 4px 20px rgba(0,0,0,0.3);
}
.welcome-logo-inner{
  width:78px;height:78px;border-radius:50%;
  background:linear-gradient(145deg,var(--srm-blue),var(--srm-dark));
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:6px;
}
.welcome-logo-inner span:first-child{
  font-size:0.62rem;color:#fff;font-weight:700;letter-spacing:0.08em;line-height:1.3;text-align:center;
}
.welcome-logo-inner span:last-child{
  font-size:0.45rem;color:var(--srm-gold);font-weight:600;letter-spacing:0.05em;margin-top:3px;
}
.welcome-uni-name{
  font-family:'EB Garamond',serif;
  font-size:1.1rem;font-weight:700;color:#fff;
  line-height:1.4;margin-bottom:0.25rem;
}
.welcome-campus{font-size:0.82rem;color:rgba(255,255,255,0.7);margin-bottom:0.15rem}
.welcome-dept{font-size:0.78rem;color:var(--srm-gold);font-weight:600;letter-spacing:0.03em}

.welcome-card-body{padding:2rem 2.5rem}
.exam-title{
  font-family:'EB Garamond',serif;
  font-size:1.55rem;font-weight:700;
  color:var(--srm-blue);
  text-align:center;margin-bottom:0.3rem;
}
.exam-subtitle{
  text-align:center;font-size:0.85rem;color:var(--gray-600);
  margin-bottom:1.5rem;
}
.exam-meta-grid{
  display:grid;grid-template-columns:1fr 1fr 1fr;
  gap:0.75rem;margin-bottom:1.75rem;
}
.meta-chip{
  background:var(--gray-100);border-radius:10px;padding:0.75rem 0.5rem;
  text-align:center;border:1px solid var(--gray-200);
}
.meta-chip .val{font-size:1.1rem;font-weight:700;color:var(--srm-blue)}
.meta-chip .lbl{font-size:0.7rem;color:var(--gray-600);margin-top:2px}

.faculty-card{
  background:var(--srm-light);
  border:1px solid var(--gray-200);
  border-left:4px solid var(--srm-gold);
  border-radius:10px;
  padding:1rem 1.25rem;
  margin-bottom:1.75rem;
  display:flex;align-items:flex-start;gap:0.75rem;
}
.faculty-avatar{
  width:44px;height:44px;border-radius:50%;
  background:linear-gradient(135deg,var(--srm-blue),var(--srm-mid));
  flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  color:#fff;font-size:1.1rem;font-weight:700;
}
.faculty-info .name{font-size:0.9rem;font-weight:700;color:var(--srm-blue)}
.faculty-info .desig{font-size:0.78rem;color:var(--gray-600);margin-top:1px}
.faculty-info .contact{font-size:0.72rem;color:var(--gray-600);margin-top:4px}
.faculty-info .contact a{color:var(--srm-blue);text-decoration:none}
.faculty-info .contact a:hover{text-decoration:underline}

.role-btns{display:grid;grid-template-columns:1fr 1fr;gap:0.85rem}
.role-btn{
  padding:1rem;border:2px solid var(--gray-200);border-radius:12px;
  background:#fff;cursor:pointer;transition:all 0.25s;
  display:flex;flex-direction:column;align-items:center;gap:6px;
  font-weight:600;font-size:0.9rem;color:var(--gray-800);
  font-family:'DM Sans',sans-serif;
}
.role-btn:hover{border-color:var(--srm-blue);background:var(--srm-light);color:var(--srm-blue);transform:translateY(-2px);box-shadow:0 4px 16px rgba(0,48,135,0.12)}
.role-btn .icon{font-size:1.8rem}

/* ── AUTH CARDS ── */
.auth-page{
  background:linear-gradient(160deg,var(--srm-dark) 0%,#002080 55%,#0038C8 100%);
  align-items:center;justify-content:center;padding:2rem;
  position:relative;overflow:hidden;
}
.auth-page::before{
  content:'';position:absolute;inset:0;
  background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.auth-card{
  background:#fff;border-radius:18px;
  box-shadow:var(--shadow-elevated);
  max-width:460px;width:100%;
  overflow:hidden;
  animation:slideUp 0.55s cubic-bezier(0.22,1,0.36,1);
  position:relative;z-index:1;
}
.auth-card-top{
  background:var(--srm-blue);
  padding:1.4rem 2rem 1.2rem;
  border-bottom:3px solid var(--srm-gold);
  display:flex;align-items:center;gap:0.9rem;
}
.auth-card-top .mini-logo{
  width:42px;height:42px;border-radius:50%;
  background:#fff;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;
  box-shadow:0 0 0 2px rgba(200,151,42,0.4);
}
.auth-card-top .mini-logo-inner{
  width:36px;height:36px;border-radius:50%;
  background:linear-gradient(145deg,var(--srm-blue),var(--srm-dark));
  display:flex;align-items:center;justify-content:center;
  font-size:0.38rem;color:#fff;font-weight:700;letter-spacing:0.05em;
  text-align:center;line-height:1.3;
}
.auth-card-top-text h2{font-family:'EB Garamond',serif;font-size:1.2rem;color:#fff;font-weight:700}
.auth-card-top-text p{font-size:0.75rem;color:rgba(255,255,255,0.7);margin-top:1px}
.auth-body{padding:1.75rem 2rem}
.back-btn{
  display:inline-flex;align-items:center;gap:5px;font-size:0.82rem;
  color:var(--gray-600);cursor:pointer;background:none;border:none;
  margin-bottom:1.25rem;transition:color 0.2s;font-family:'DM Sans',sans-serif;
  padding:0;
}
.back-btn:hover{color:var(--srm-blue)}
.form-group{margin-bottom:1.2rem}
.form-group label{display:block;font-size:0.82rem;font-weight:600;color:var(--gray-600);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.03em}
.form-group input,.form-group select{
  width:100%;padding:0.8rem 1rem;
  border:1.5px solid var(--gray-200);border-radius:9px;
  font-family:'DM Sans',sans-serif;font-size:0.9rem;color:var(--gray-800);
  background:#fff;transition:all 0.2s;
}
.form-group input:focus,.form-group select:focus{
  outline:none;border-color:var(--srm-blue);
  box-shadow:0 0 0 3px rgba(0,48,135,0.1);
}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
@media(max-width:520px){.form-row{grid-template-columns:1fr}}
.submit-btn{
  width:100%;padding:0.9rem;border:none;border-radius:9px;
  font-family:'DM Sans',sans-serif;font-size:0.9rem;font-weight:700;
  cursor:pointer;transition:all 0.25s;margin-top:0.75rem;
  letter-spacing:0.02em;
}
.submit-btn.primary{
  background:linear-gradient(135deg,var(--srm-blue),#0042D0);
  color:#fff;
}
.submit-btn.primary:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,48,135,0.3)}
.submit-btn:disabled{opacity:0.5;cursor:not-allowed;transform:none!important}
.err-msg{
  background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;
  border-radius:8px;padding:0.7rem 1rem;font-size:0.85rem;
  margin-bottom:1rem;display:none;
}
.err-msg.show{display:block}
.ok-msg{
  background:#F0FDF4;color:#166534;border:1px solid #BBF7D0;
  border-radius:8px;padding:0.7rem 1rem;font-size:0.85rem;
  margin-bottom:1rem;display:none;
}
.ok-msg.show{display:block}
.auth-link-row{text-align:center;margin-top:1rem;font-size:0.82rem;color:var(--gray-600)}
.auth-link{background:none;border:none;color:var(--srm-blue);cursor:pointer;font-weight:700;text-decoration:underline;font-family:'DM Sans',sans-serif;font-size:0.82rem}

/* ── QUIZ PAGE ── */
#quiz-page{background:var(--gray-50);flex:1}
.quiz-topbar{
  background:#fff;
  border-bottom:2px solid var(--gray-200);
  padding:0 2rem;
  position:sticky;top:0;z-index:100;
  display:flex;align-items:center;justify-content:space-between;
  height:64px;
  box-shadow:0 2px 8px rgba(0,0,0,0.05);
}
.quiz-brand{display:flex;align-items:center;gap:0.75rem}
.quiz-brand-logo{
  width:36px;height:36px;border-radius:50%;
  background:var(--srm-blue);
  display:flex;align-items:center;justify-content:center;
  font-size:0.38rem;color:#fff;font-weight:700;letter-spacing:0.05em;
  text-align:center;line-height:1.3;flex-shrink:0;
}
.quiz-brand-text{font-family:'EB Garamond',serif;font-size:1rem;font-weight:700;color:var(--srm-blue)}
.quiz-brand-text small{display:block;font-family:'DM Sans',sans-serif;font-size:0.7rem;color:var(--gray-600);font-weight:400}
.quiz-right{display:flex;align-items:center;gap:1.25rem}
.student-badge{font-size:0.82rem;color:var(--gray-600);text-align:right}
.student-badge strong{display:block;color:var(--gray-800);font-weight:700}
.timer-box{
  font-family:'JetBrains Mono',monospace;font-size:0.95rem;font-weight:700;
  padding:0.4rem 0.9rem;background:var(--srm-blue);color:#fff;
  border-radius:6px;min-width:88px;text-align:center;
  transition:background 0.3s;
}
.timer-box.warning{background:var(--red);animation:blink 0.9s ease-in-out infinite}
.exit-btn{
  padding:0.4rem 0.9rem;background:var(--gray-100);color:var(--gray-600);
  border:1.5px solid var(--gray-200);border-radius:6px;cursor:pointer;
  font-size:0.82rem;font-weight:600;font-family:'DM Sans',sans-serif;
  transition:all 0.2s;
}
.exit-btn:hover{border-color:var(--red);color:var(--red)}

.quiz-progress-bar{height:4px;background:var(--gray-200)}
.quiz-progress-fill{height:100%;background:linear-gradient(90deg,var(--srm-blue),var(--srm-gold));transition:width 0.5s ease}

.quiz-body{max-width:780px;margin:0 auto;padding:2rem;flex:1}

/* Question nav dots */
.q-nav-wrap{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:1.5rem}
.q-dot{
  width:32px;height:32px;border-radius:8px;
  border:1.5px solid var(--gray-200);background:#fff;
  cursor:pointer;font-size:0.75rem;font-weight:600;color:var(--gray-600);
  transition:all 0.15s;display:flex;align-items:center;justify-content:center;
}
.q-dot:hover{border-color:var(--srm-blue);color:var(--srm-blue)}
.q-dot.answered{background:var(--srm-blue);border-color:var(--srm-blue);color:#fff}
.q-dot.current{background:var(--srm-gold);border-color:var(--srm-gold);color:#fff}

.question-card{
  background:#fff;border-radius:14px;
  border:1px solid var(--gray-200);padding:2rem;
  box-shadow:var(--shadow-card);
}
.q-header{
  display:flex;justify-content:space-between;align-items:center;
  margin-bottom:1.25rem;padding-bottom:1rem;
  border-bottom:1px solid var(--gray-200);
}
.q-num-badge{
  background:var(--srm-blue);color:#fff;
  font-size:0.7rem;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;
  padding:0.3rem 0.75rem;border-radius:5px;
}
.q-counter{font-size:0.82rem;color:var(--gray-600)}
.q-text{
  font-family:'EB Garamond',serif;
  font-size:1.2rem;color:var(--gray-800);line-height:1.65;
  margin-bottom:1.75rem;font-weight:600;
}
.options-grid{display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:1.75rem}
.opt-btn{
  padding:0.9rem 1rem;border:1.5px solid var(--gray-200);border-radius:9px;
  background:#fff;cursor:pointer;transition:all 0.2s;
  text-align:left;font-size:0.9rem;color:var(--gray-700);
  display:flex;align-items:center;gap:0.75rem;
  font-family:'DM Sans',sans-serif;
}
.opt-btn:hover{border-color:var(--srm-blue);background:var(--srm-light);color:var(--srm-blue)}
.opt-btn.selected{border-color:var(--srm-blue);background:var(--srm-light);color:var(--srm-blue);font-weight:600}
/* Review mode */
.opt-btn.correct-ans{border-color:var(--green);background:var(--green-light);color:var(--green);font-weight:600}
.opt-btn.wrong-ans{border-color:var(--red);background:var(--red-light);color:var(--red);font-weight:600}
.opt-btn.correct-ans.selected{border-color:var(--green);background:var(--green-light);color:var(--green)}
.opt-btn:disabled{cursor:default}
.opt-label{
  width:26px;height:26px;border-radius:6px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-weight:700;font-size:0.8rem;
  background:var(--gray-100);color:var(--gray-600);
  transition:all 0.2s;
}
.opt-btn.selected .opt-label{background:var(--srm-blue);color:#fff}
.opt-btn.correct-ans .opt-label{background:var(--green);color:#fff}
.opt-btn.wrong-ans .opt-label{background:var(--red);color:#fff}

.nav-row{display:flex;gap:0.75rem;margin-top:1.5rem}
.nav-btn{
  flex:1;padding:0.85rem;border:1.5px solid var(--gray-200);background:#fff;
  border-radius:9px;cursor:pointer;font-weight:600;color:var(--gray-700);
  transition:all 0.2s;font-family:'DM Sans',sans-serif;font-size:0.88rem;
}
.nav-btn:hover:not(:disabled){border-color:var(--srm-blue);color:var(--srm-blue)}
.nav-btn:disabled{opacity:0.4;cursor:not-allowed}
.submit-quiz-btn{
  flex:1;padding:0.85rem;
  background:linear-gradient(135deg,var(--srm-blue),#0042D0);
  color:#fff;border:none;border-radius:9px;cursor:pointer;
  font-weight:700;transition:all 0.2s;
  font-family:'DM Sans',sans-serif;font-size:0.88rem;
  display:none;
}
.submit-quiz-btn:hover{transform:translateY(-2px);box-shadow:0 5px 16px rgba(0,48,135,0.3)}
.submit-quiz-btn.show-always{display:block}

/* ── RESULTS PAGE ── */
#results-page{background:var(--gray-50);padding:0}
.results-topbar{
  background:var(--srm-blue);
  border-bottom:3px solid var(--srm-gold);
  padding:1.25rem 2rem;
  display:flex;align-items:center;gap:1rem;
}
.results-topbar h2{font-family:'EB Garamond',serif;font-size:1.2rem;font-weight:700;color:#fff}
.results-topbar p{font-size:0.75rem;color:rgba(255,255,255,0.7);margin-top:1px}
.results-body{max-width:900px;margin:0 auto;padding:2rem}

.score-summary-card{
  background:#fff;border-radius:14px;
  box-shadow:var(--shadow-card);border:1px solid var(--gray-200);
  padding:2rem;margin-bottom:2rem;
}
.score-hero{display:flex;gap:2rem;align-items:center;margin-bottom:1.75rem}
.score-ring-wrap{flex-shrink:0;display:flex;align-items:center;justify-content:center}
.score-ring{
  width:150px;height:150px;border-radius:50%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  font-family:'EB Garamond',serif;
}
.score-ring.excellent{background:linear-gradient(145deg,var(--green),#22C55E)}
.score-ring.good{background:linear-gradient(145deg,var(--srm-blue),var(--srm-mid))}
.score-ring.average{background:linear-gradient(145deg,var(--amber),#FBBF24)}
.score-ring.poor{background:linear-gradient(145deg,var(--red),#F87171)}
.score-ring .pct{font-size:2.8rem;font-weight:700;color:#fff;line-height:1}
.score-ring .lbl{font-size:0.75rem;color:rgba(255,255,255,0.8);margin-top:2px;font-family:'DM Sans',sans-serif}
.score-details-grid{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.detail-block{background:var(--gray-100);border-radius:10px;padding:1rem;text-align:center}
.detail-block .val{font-size:1.5rem;font-weight:700;color:var(--srm-blue);font-family:'EB Garamond',serif}
.detail-block .lbl{font-size:0.72rem;color:var(--gray-600);margin-top:3px;text-transform:uppercase;letter-spacing:0.04em}
@media(max-width:600px){.score-hero{flex-direction:column;text-align:center}.score-details-grid{grid-template-columns:1fr 1fr}}

.result-actions{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:2rem}
.res-btn{
  padding:0.9rem;border-radius:9px;border:none;cursor:pointer;
  font-weight:700;font-family:'DM Sans',sans-serif;font-size:0.88rem;
  transition:all 0.2s;
}
.res-btn.primary{background:linear-gradient(135deg,var(--srm-blue),#0042D0);color:#fff}
.res-btn.primary:hover{transform:translateY(-2px);box-shadow:0 5px 16px rgba(0,48,135,0.25)}
.res-btn.secondary{background:var(--gray-100);color:var(--gray-800);border:1.5px solid var(--gray-200)}
.res-btn.secondary:hover{background:var(--gray-200)}
@media(max-width:520px){.result-actions{grid-template-columns:1fr}}

/* Answer review */
.review-section{margin-top:2rem}
.review-title{
  font-family:'EB Garamond',serif;font-size:1.4rem;font-weight:700;color:var(--gray-800);
  margin-bottom:1rem;padding-bottom:0.75rem;border-bottom:2px solid var(--gray-200);
  display:flex;align-items:center;gap:0.5rem;
}
.review-card{
  background:#fff;border-radius:12px;border:1px solid var(--gray-200);
  margin-bottom:1rem;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.04);
}
.review-card-header{
  padding:1rem 1.25rem;
  border-bottom:1px solid var(--gray-200);
  display:flex;align-items:center;gap:0.75rem;
}
.review-card-header.correct-q{background:#F0FDF4;border-bottom-color:#BBF7D0}
.review-card-header.wrong-q{background:#FEF2F2;border-bottom-color:#FECACA}
.review-card-header.skipped-q{background:#FFFBEB;border-bottom-color:#FDE68A}
.review-q-num{
  width:28px;height:28px;border-radius:6px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-size:0.72rem;font-weight:700;
}
.correct-q .review-q-num{background:var(--green);color:#fff}
.wrong-q .review-q-num{background:var(--red);color:#fff}
.skipped-q .review-q-num{background:var(--amber);color:#fff}
.review-q-text{font-weight:600;font-size:0.88rem;color:var(--gray-800);line-height:1.4}
.review-status{margin-left:auto;font-size:0.72rem;font-weight:700;padding:0.2rem 0.6rem;border-radius:4px}
.correct-q .review-status{background:var(--green-light);color:var(--green)}
.wrong-q .review-status{background:var(--red-light);color:var(--red)}
.skipped-q .review-status{background:#FEF3C7;color:var(--amber)}
.review-opts{padding:1rem 1.25rem;display:grid;grid-template-columns:1fr 1fr;gap:6px}
@media(max-width:520px){.review-opts{grid-template-columns:1fr}}
.review-opt{
  padding:0.55rem 0.75rem;border-radius:7px;font-size:0.82rem;
  display:flex;align-items:center;gap:0.5rem;
  background:var(--gray-100);color:var(--gray-600);
}
.review-opt.is-correct{background:var(--green-light);color:var(--green);font-weight:600}
.review-opt.is-wrong{background:var(--red-light);color:var(--red);font-weight:600}
.review-opt-label{
  width:20px;height:20px;border-radius:4px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-size:0.65rem;font-weight:700;background:var(--gray-200);color:var(--gray-600);
}
.review-opt.is-correct .review-opt-label{background:var(--green);color:#fff}
.review-opt.is-wrong .review-opt-label{background:var(--red);color:#fff}

/* ── ADMIN PANEL ── */
#admin-page{background:var(--gray-50);flex:1;padding:0}
.admin-topbar{
  background:var(--srm-blue);border-bottom:3px solid var(--srm-gold);
  padding:1.1rem 2rem;
  display:flex;align-items:center;justify-content:space-between;
}
.admin-topbar h1{font-family:'EB Garamond',serif;font-size:1.3rem;font-weight:700;color:#fff}
.admin-topbar p{font-size:0.72rem;color:rgba(255,255,255,0.65);margin-top:1px}
.logout-btn{
  padding:0.45rem 1rem;background:rgba(255,255,255,0.15);color:#fff;
  border:1.5px solid rgba(255,255,255,0.3);border-radius:6px;cursor:pointer;
  font-weight:600;font-size:0.82rem;font-family:'DM Sans',sans-serif;
  transition:all 0.2s;
}
.logout-btn:hover{background:rgba(255,255,255,0.25)}
.admin-body{max-width:1300px;margin:0 auto;padding:2rem}
.stats-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.25rem;margin-bottom:2rem}
.stat-box{
  background:#fff;border-radius:12px;padding:1.5rem;
  box-shadow:var(--shadow-card);border:1px solid var(--gray-200);
  border-top:3px solid var(--srm-blue);
}
.stat-box .num{font-family:'EB Garamond',serif;font-size:2.5rem;font-weight:700;color:var(--srm-blue);line-height:1}
.stat-box .ttl{font-size:0.8rem;font-weight:600;color:var(--gray-600);margin-top:6px;text-transform:uppercase;letter-spacing:0.04em}
.stat-box .desc{font-size:0.72rem;color:var(--gray-400);margin-top:3px}
.admin-toolbar{
  background:#fff;border-radius:12px;padding:1.25rem;
  margin-bottom:1.5rem;box-shadow:var(--shadow-card);border:1px solid var(--gray-200);
  display:flex;gap:1rem;align-items:center;flex-wrap:wrap;
}
.admin-search{
  flex:1;min-width:200px;padding:0.7rem 1rem;
  border:1.5px solid var(--gray-200);border-radius:8px;
  font-family:'DM Sans',sans-serif;font-size:0.88rem;
}
.admin-search:focus{outline:none;border-color:var(--srm-blue);box-shadow:0 0 0 3px rgba(0,48,135,0.1)}
.admin-btn{
  padding:0.7rem 1.2rem;border-radius:8px;border:none;cursor:pointer;
  font-weight:700;font-family:'DM Sans',sans-serif;font-size:0.82rem;
  transition:all 0.2s;white-space:nowrap;
}
.admin-btn.dl{background:linear-gradient(135deg,var(--srm-blue),#0042D0);color:#fff}
.admin-btn.dl:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,48,135,0.3)}
.admin-btn.danger{background:#FEF2F2;color:var(--red);border:1.5px solid #FECACA}
.admin-btn.danger:hover{background:#FEE2E2}
.results-table-wrap{background:#fff;border-radius:12px;box-shadow:var(--shadow-card);border:1px solid var(--gray-200);overflow:hidden}
.tbl-scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:0.85rem}
thead{background:var(--gray-100);border-bottom:2px solid var(--gray-200)}
th{padding:0.9rem 1rem;text-align:left;font-weight:700;color:var(--gray-600);text-transform:uppercase;font-size:0.72rem;letter-spacing:0.05em;white-space:nowrap}
td{padding:0.9rem 1rem;border-bottom:1px solid var(--gray-200);color:var(--gray-700);vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:var(--srm-light)}
.badge{display:inline-block;padding:0.3rem 0.65rem;border-radius:5px;font-weight:700;font-size:0.78rem}
.badge.hi{background:var(--green-light);color:var(--green)}
.badge.mid{background:#DBEAFE;color:#1D4ED8}
.badge.lo{background:var(--red-light);color:var(--red)}
.empty-state{text-align:center;padding:3.5rem 2rem;color:var(--gray-400)}
.empty-state .icon{font-size:3rem;margin-bottom:0.75rem}

/* ── ANIMATIONS ── */
@keyframes slideUp{
  from{opacity:0;transform:translateY(32px)}
  to{opacity:1;transform:translateY(0)}
}
@keyframes blink{
  0%,100%{opacity:1}
  50%{opacity:0.65}
}

/* ── RESPONSIVE ── */
@media(max-width:768px){
  .quiz-topbar{padding:0 1rem;height:56px}
  .quiz-body,.results-body,.admin-body{padding:1rem}
  .question-card{padding:1.25rem}
  .quiz-brand-text small{display:none}
  .timer-box{font-size:0.85rem;padding:0.35rem 0.7rem;min-width:76px}
}
</style>
</head>
<body>

<!-- ══════════════════════════════════════════════
     WELCOME PAGE
══════════════════════════════════════════════ -->
     <div id="welcome" class="page active">
  <div class="welcome-card">
    <div class="welcome-card-header">
      <div class="welcome-uni-name">
        SRM Institute of Science and Technology
      </div>
      <div class="welcome-campus">Tiruchirapalli Campus</div>
      <div class="welcome-dept">Department of Chemistry</div>
    </div>

    <div class="welcome-card-body">
      <div class="exam-title">CLA 2 – Environmental Science</div>
      <div class="exam-subtitle">
        Continuous Learning Assessment · Academic Year 2025–26
      </div>

      <div class="exam-meta-grid">
        <div class="meta-chip">
          <div class="val">30</div>
          <div class="lbl">Questions</div>
        </div>
        <div class="meta-chip">
          <div class="val">40</div>
          <div class="lbl">Minutes</div>
        </div>
        <div class="meta-chip">
          <div class="val">30</div>
          <div class="lbl">Max Marks</div>
        </div>
      </div>

      <div class="faculty-card">
        <div class="faculty-avatar">U</div>
        <div class="faculty-info">
          <div class="name">Dr. Ujwala B.</div>
          <div class="desig">
            Assistant Professor, Department of Chemistry
          </div>
          <div class="contact">
            📞 <a href="tel:04312258444">0431-2258444</a> &nbsp;|&nbsp;
            ✉ <a href="mailto:ujjwala.b@ist.srmtrichy.edu.in">
              ujjwala.b@ist.srmtrichy.edu.in
            </a>
          </div>
        </div>
      </div>

      <div class="role-btns">
        <button class="role-btn" onclick="showPage('student-login')">
          <span class="icon">🎓</span>
          Student Login
        </button>
        <button class="role-btn" onclick="showPage('admin-login')">
          <span class="icon">🔐</span>
          Faculty / Admin
        </button>
      </div>
    </div>
  </div>
</div>
<!-- ══════════════════════════════════════════════
     STUDENT LOGIN
══════════════════════════════════════════════ -->
<div id="student-login" class="page auth-page">
  <div class="auth-card">
    <div class="auth-card-top">
      <div class="mini-logo"><div class="mini-logo-inner">SRM IST</div></div>
      <div class="auth-card-top-text">
        <h2>Student Login</h2>
        <p>SRM IST Trichy · Environmental Science CLA 2</p>
      </div>
    </div>
    <div class="auth-body">
      <button class="back-btn" onclick="showPage('welcome')">← Back to Home</button>
      <div class="err-msg" id="login-err"></div>
      <div class="ok-msg" id="login-ok"></div>
      <div class="form-group">
        <label>Registration Number</label>
        <input type="text" id="login-reg" placeholder="e.g. RA2411003010001">
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" id="login-pw" placeholder="Enter your password">
      </div>
      <button class="submit-btn primary" onclick="doLogin()">Login &amp; Begin Assessment</button>
      <div class="auth-link-row">
        New student? <button class="auth-link" onclick="showPage('student-register')">Register Here</button>
      </div>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════════
     STUDENT REGISTRATION
══════════════════════════════════════════════ -->
<div id="student-register" class="page auth-page">
  <div class="auth-card" style="max-width:500px">
    <div class="auth-card-top">
      <div class="mini-logo"><div class="mini-logo-inner">SRM IST</div></div>
      <div class="auth-card-top-text">
        <h2>Student Registration</h2>
        <p>Create your account to access the assessment</p>
      </div>
    </div>
    <div class="auth-body">
      <button class="back-btn" onclick="showPage('welcome')">← Back to Home</button>
      <div class="err-msg" id="reg-err"></div>
      <div class="ok-msg" id="reg-ok"></div>
      <div class="form-row">
        <div class="form-group">
          <label>Registration Number</label>
          <input type="text" id="reg-num" placeholder="RA2411003010001">
        </div>
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="reg-name" placeholder="Full Name">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Class / Section</label>
          <input type="text" id="reg-class" placeholder="e.g. I B.Sc – A">
        </div>
        <div class="form-group">
          <label>Date of Birth</label>
          <input type="date" id="reg-dob">
        </div>
      </div>
      <div class="form-group">
        <label>College Email</label>
        <input type="email" id="reg-email" placeholder="yourname@ist.srmtrichy.edu.in">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="reg-pw" placeholder="Min 6 characters">
        </div>
        <div class="form-group">
          <label>Confirm Password</label>
          <input type="password" id="reg-pw2" placeholder="Repeat password">
        </div>
      </div>
      <button class="submit-btn primary" onclick="doRegister()">Create Account</button>
      <div class="auth-link-row">
        Already registered? <button class="auth-link" onclick="showPage('student-login')">Login</button>
      </div>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════════
     ADMIN LOGIN
══════════════════════════════════════════════ -->
<div id="admin-login" class="page auth-page">
  <div class="auth-card">
    <div class="auth-card-top">
      <div class="mini-logo"><div class="mini-logo-inner">SRM IST</div></div>
      <div class="auth-card-top-text">
        <h2>Faculty / Admin Login</h2>
        <p>SRM IST Trichy · Assessment Administration</p>
      </div>
    </div>
    <div class="auth-body">
      <button class="back-btn" onclick="showPage('welcome')">← Back to Home</button>
      <div class="err-msg" id="adm-err"></div>
      <div class="form-group">
        <label>Username</label>
        <input type="text" id="adm-user" placeholder="Admin username">
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" id="adm-pw" placeholder="Admin password">
      </div>
      <button class="submit-btn primary" onclick="doAdminLogin()">Access Dashboard</button>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════════
     QUIZ PAGE
══════════════════════════════════════════════ -->
<div id="quiz-page" class="page">
  <div class="quiz-topbar">
    <div class="quiz-brand">
      <div class="quiz-brand-logo">SRM IST</div>
      <div class="quiz-brand-text">
        CLA 2 – Environmental Science
        <small>SRM Institute of Science &amp; Technology, Trichy</small>
      </div>
    </div>
    <div class="quiz-right">
      <div class="student-badge">
        <strong id="hdr-name">Student</strong>
        <span id="hdr-reg">–</span>
      </div>
      <div class="timer-box" id="timer">40:00</div>
      <button class="exit-btn" onclick="confirmExit()">Exit</button>
    </div>
  </div>
  <div class="quiz-progress-bar"><div class="quiz-progress-fill" id="progress-fill" style="width:3.33%"></div></div>
  <div class="quiz-body">
    <div class="q-nav-wrap" id="q-nav"></div>
    <div class="question-card" id="question-card">
      <div class="q-header">
        <span class="q-num-badge">Question <span id="q-num">1</span></span>
        <span class="q-counter"><span id="q-prog">1</span> of 30</span>
      </div>
      <div class="q-text" id="q-text">Loading…</div>
      <div class="options-grid" id="options-grid"></div>
      <div class="nav-row">
        <button class="nav-btn" id="prev-btn" onclick="prevQ()" disabled>← Prev</button>
        <button class="nav-btn" id="next-btn" onclick="nextQ()">Next →</button>
        <button class="submit-quiz-btn" id="sub-btn" onclick="confirmSubmit()">Submit Quiz ✓</button>
      </div>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════════
     RESULTS PAGE
══════════════════════════════════════════════ -->
<div id="results-page" class="page">
  <div class="results-topbar">
    <div>
      <h2 id="res-title">Assessment Complete</h2>
      <p>SRM Institute of Science &amp; Technology, Trichy · Dept. of Chemistry</p>
    </div>
  </div>
  <div class="results-body">
    <div class="score-summary-card">
      <div class="score-hero">
        <div class="score-ring-wrap">
          <div class="score-ring" id="score-ring">
            <div class="pct" id="score-pct">–</div>
            <div class="lbl">Score</div>
          </div>
        </div>
        <div class="score-details-grid">
          <div class="detail-block"><div class="val" id="det-correct">–</div><div class="lbl">Correct</div></div>
          <div class="detail-block"><div class="val" id="det-grade">–</div><div class="lbl">Grade</div></div>
          <div class="detail-block"><div class="val" id="det-marks">–</div><div class="lbl">Marks</div></div>
          <div class="detail-block"><div class="val" id="det-time">–</div><div class="lbl">Submitted</div></div>
        </div>
      </div>
      <div style="font-size:0.82rem;color:var(--gray-600);padding-top:1rem;border-top:1px solid var(--gray-200)">
        <strong>Student:</strong> <span id="det-student">–</span> &nbsp;|&nbsp;
        <strong>Reg. No.:</strong> <span id="det-reg">–</span> &nbsp;|&nbsp;
        <strong>Section:</strong> <span id="det-section">–</span>
      </div>
    </div>
    <div class="result-actions">
      <button class="res-btn primary" onclick="scrollToReview()">📋 View Answer Review</button>
      <button class="res-btn secondary" onclick="goHome()">← Back to Home</button>
    </div>
    <div class="review-section" id="review-section">
      <div class="review-title">📝 Answer Review – All 30 Questions</div>
      <div id="review-cards"></div>
    </div>
  </div>
</div>

<!-- ══════════════════════════════════════════════
     ADMIN PANEL
══════════════════════════════════════════════ -->
<div id="admin-page" class="page">
  <div class="admin-topbar">
    <div>
      <h1>Assessment Dashboard</h1>
      <p>CLA 2 – Environmental Science · Dr. Ujwala B. · SRMIST Trichy</p>
    </div>
    <button class="logout-btn" onclick="showPage('welcome')">Logout</button>
  </div>
  <div class="admin-body">
    <div class="stats-row" id="stats-row">
      <div class="stat-box"><div class="num" id="st-total">0</div><div class="ttl">Total Attempts</div><div class="desc">Students who completed</div></div>
      <div class="stat-box"><div class="num" id="st-avg">0%</div><div class="ttl">Class Average</div><div class="desc">Mean score</div></div>
      <div class="stat-box"><div class="num" id="st-passed">0</div><div class="ttl">Passed (≥60%)</div><div class="desc">Qualifying students</div></div>
      <div class="stat-box"><div class="num" id="st-top">0%</div><div class="ttl">Top Score</div><div class="desc">Highest performance</div></div>
    </div>
    <div class="admin-toolbar">
      <input class="admin-search" id="adm-search" type="text" placeholder="Search by name or registration number…" oninput="filterAdminTable()">
      <button class="admin-btn dl" onclick="exportCSV()">⬇ Download Report</button>
      <button class="admin-btn danger" onclick="clearData()">🗑 Clear All Data</button>
    </div>
    <div class="results-table-wrap">
      <div class="tbl-scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Reg. No.</th>
              <th>Section</th>
              <th>Score</th>
              <th>Grade</th>
              <th>Percentage</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody id="adm-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<script>
// ════════════════════════════════════════════════════════════
// CONFIG
// ════════════════════════════════════════════════════════════
let me = null;
let curQ = 0;
let answers = new Array(30).fill(null);
let timeLeft = 40 * 60;
let ticker = null;

// ════════════════════════════════════════════════════════════
// NAVIGATION
// ════════════════════════════════════════════════════════════
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'admin-page') renderAdmin();
}

function goHome() {
  clearInterval(ticker);
  me = null; curQ = 0; answers = new Array(30).fill(null);
  showPage('welcome');
}

function showErr(el, msg) { el.textContent = msg; el.classList.add('show'); }

// ════════════════════════════════════════════════════════════
// AUTH – LOGIN
// ════════════════════════════════════════════════════════════
async function doLogin() {
  const reg = document.getElementById('login-reg').value.trim().toUpperCase();
  const pw  = document.getElementById('login-pw').value;
  const err = document.getElementById('login-err');
  err.classList.remove('show');

  if (!reg || !pw) { showErr(err, 'Please enter both Registration Number and Password.'); return; }

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reg, pw })
    });
    const data = await res.json();
    if (!res.ok) { showErr(err, data.error || 'Login failed.'); return; }
    
    me = data.student;
    startQuiz();
  } catch(e) {
    showErr(err, 'Server connection failed. Make sure backend is running.');
  }
}

// ════════════════════════════════════════════════════════════
// AUTH – REGISTER
// ════════════════════════════════════════════════════════════
async function doRegister() {
  const reg   = document.getElementById('reg-num').value.trim().toUpperCase();
  const name  = document.getElementById('reg-name').value.trim();
  const cls   = document.getElementById('reg-class').value.trim();
  const dob   = document.getElementById('reg-dob').value;
  const email = document.getElementById('reg-email').value.trim();
  const pw    = document.getElementById('reg-pw').value;
  const pw2   = document.getElementById('reg-pw2').value;
  const err   = document.getElementById('reg-err');
  const ok    = document.getElementById('reg-ok');
  err.classList.remove('show'); ok.classList.remove('show');

  if (!reg || !name || !cls || !dob || !email || !pw) {
    showErr(err, 'All fields are required.'); return;
  }
  if (pw.length < 6) { showErr(err, 'Password must be at least 6 characters.'); return; }
  if (pw !== pw2)    { showErr(err, 'Passwords do not match.'); return; }

  try {
    const res = await fetch('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reg, name, cls, dob, email, pw })
    });
    const data = await res.json();
    if (!res.ok) { showErr(err, data.error || 'Registration failed.'); return; }
    
    ok.textContent = 'Registration successful! Redirecting to login...';
    ok.classList.add('show');
    setTimeout(() => showPage('student-login'), 2000);
  } catch(e) {
    showErr(err, 'Server connection failed.');
  }
}

// ════════════════════════════════════════════════════════════
// AUTH – ADMIN
// ════════════════════════════════════════════════════════════
function doAdminLogin() {
  const u = document.getElementById('adm-user').value;
  const p = document.getElementById('adm-pw').value;
  const err = document.getElementById('adm-err');
  if (u === 'UJJWALA' && p === 'UJJWALA@2026') {
    err.classList.remove('show');
    showPage('admin-page');
  } else {
    showErr(err, 'Invalid credentials.');
  }
}

// ════════════════════════════════════════════════════════════
// QUIZ
// ════════════════════════════════════════════════════════════
function startQuiz() {
  curQ = 0;
  answers = new Array(30).fill(null);
  timeLeft = 40 * 60;
  document.getElementById('hdr-name').textContent = me.name;
  document.getElementById('hdr-reg').textContent  = me.reg;
  showPage('quiz-page');
  buildNavDots();
  renderQ();
  runTimer();
}

function buildNavDots() {
  const wrap = document.getElementById('q-nav');
  wrap.innerHTML = '';
  for (let i = 0; i < 30; i++) {
    const d = document.createElement('button');
    d.className = 'q-dot' + (i === 0 ? ' current' : '');
    d.id = 'dot-' + i;
    d.textContent = i + 1;
    d.onclick = () => jumpQ(i);
    wrap.appendChild(d);
  }
}

function updateNavDots() {
  for (let i = 0; i < 30; i++) {
    const d = document.getElementById('dot-' + i);
    d.className = 'q-dot';
    if (i === curQ) d.classList.add('current');
    else if (answers[i] !== null) d.classList.add('answered');
  }
}

function renderQ() {
  const q = QUESTIONS[curQ];
  document.getElementById('q-num').textContent  = curQ + 1;
  document.getElementById('q-prog').textContent = curQ + 1;
  document.getElementById('q-text').textContent = q.text;

  const fill = Math.round(((curQ + 1) / 30) * 100);
  document.getElementById('progress-fill').style.width = fill + '%';

  const labels = ['A','B','C','D'];
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn' + (answers[curQ] === i ? ' selected' : '');
    btn.innerHTML = \\\`<span class="opt-label">\\\${labels[i]}</span>\\\${opt}\\\`;
    btn.onclick = () => selectAns(i);
    grid.appendChild(btn);
  });

  document.getElementById('prev-btn').disabled = curQ === 0;
  const nextBtn = document.getElementById('next-btn');
  const subBtn  = document.getElementById('sub-btn');
  nextBtn.style.display = curQ === 29 ? 'none' : 'block';
  subBtn.style.display  = curQ === 29 ? 'block' : 'none';

  updateNavDots();
}

function selectAns(idx) {
  answers[curQ] = idx;
  renderQ();
}

function nextQ() { if (curQ < 29) { curQ++; renderQ(); scrollTop(); } }
function prevQ() { if (curQ > 0)  { curQ--; renderQ(); scrollTop(); } }
function jumpQ(i) { curQ = i; renderQ(); scrollTop(); }
function scrollTop() { document.getElementById('question-card').scrollIntoView({ behavior: 'smooth', block: 'start' }); }

function confirmExit() {
  if (confirm('Are you sure you want to exit? Your progress will not be saved and you will lose your attempt.')) {
    clearInterval(ticker);
    goHome();
  }
}

function confirmSubmit() {
  const unanswered = answers.filter(a => a === null).length;
  let msg = 'Submit your quiz now?';
  if (unanswered > 0) msg = \\\`You have \\\${unanswered} unanswered question(s). Submit anyway?\\\`;
  if (confirm(msg)) submitQuiz();
}

function runTimer() {
  const el = document.getElementById('timer');
  ticker = setInterval(() => {
    timeLeft--;
    const m = Math.floor(timeLeft / 60), s = timeLeft % 60;
    el.textContent = \\\`\\\${m}:\\\${s.toString().padStart(2,'0')}\\\`;
    if (timeLeft <= 300) el.classList.add('warning');
    if (timeLeft <= 0) { clearInterval(ticker); alert('⏰ Time is up! Your quiz is being submitted.'); submitQuiz(); }
  }, 1000);
}

async function submitQuiz() {
  clearInterval(ticker);

  let correct = 0;
  QUESTIONS.forEach((q, i) => { if (answers[i] === q.answer) correct++; });

  const pct = Math.round(correct / 30 * 100);
  let grade, ringClass;
  if      (pct >= 80) { grade = 'O';  ringClass = 'excellent'; }
  else if (pct >= 70) { grade = 'A+'; ringClass = 'good'; }
  else if (pct >= 60) { grade = 'A';  ringClass = 'good'; }
  else if (pct >= 50) { grade = 'B+'; ringClass = 'average'; }
  else if (pct >= 40) { grade = 'B';  ringClass = 'average'; }
  else                { grade = 'F';  ringClass = 'poor'; }

  // Save to DB
  try {
    await fetch('/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: me.name,
        reg: me.reg,
        className: me.cls,
        correct: correct,
        percentage: pct,
        grade: grade,
        answers: answers
      })
    });
  } catch(e) { console.error('Error saving result', e); }

  const ts = new Date().toISOString();

  // Populate result page
  document.getElementById('res-title').textContent = pct >= 60 ? '🎉 Well Done, ' + me.name + '!' : 'Assessment Submitted';
  document.getElementById('score-pct').textContent = pct + '%';
  document.getElementById('score-ring').className = 'score-ring ' + ringClass;
  document.getElementById('det-correct').textContent = correct + ' / 30';
  document.getElementById('det-grade').textContent   = grade;
  document.getElementById('det-marks').textContent   = correct + ' / 30';
  const d = new Date(ts);
  document.getElementById('det-time').textContent    = d.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
  document.getElementById('det-student').textContent = me.name;
  document.getElementById('det-reg').textContent     = me.reg;
  document.getElementById('det-section').textContent = me.cls;

  buildReview();
  showPage('results-page');
}

function buildReview() {
  const labels = ['A','B','C','D'];
  const wrap = document.getElementById('review-cards');
  wrap.innerHTML = '';

  QUESTIONS.forEach((q, i) => {
    const userAns = answers[i];
    const isCorrect = userAns === q.answer;
    const isSkipped = userAns === null;
    const headerCls = isSkipped ? 'skipped-q' : (isCorrect ? 'correct-q' : 'wrong-q');
    const status    = isSkipped ? 'Not Answered' : (isCorrect ? '✓ Correct' : '✗ Incorrect');

    let optsHtml = '';
    q.options.forEach((opt, oi) => {
      let cls = 'review-opt';
      if (oi === q.answer) cls += ' is-correct';
      else if (oi === userAns && !isCorrect) cls += ' is-wrong';
      optsHtml += \\\`<div class="\\\${cls}"><span class="review-opt-label">\\\${labels[oi]}</span>\\\${opt}</div>\\\`;
    });

    wrap.innerHTML += \\\`
      <div class="review-card">
        <div class="review-card-header \\\${headerCls}">
          <div class="review-q-num">\\\${i+1}</div>
          <div class="review-q-text">\\\${q.text}</div>
          <div class="review-status">\\\${status}</div>
        </div>
        <div class="review-opts">\\\${optsHtml}</div>
      </div>\\\`;
  });
}

function scrollToReview() {
  document.getElementById('review-section').scrollIntoView({ behavior: 'smooth' });
}

// ════════════════════════════════════════════════════════════
// ADMIN
// ════════════════════════════════════════════════════════════
let adminDataCache = [];

async function renderAdmin() {
  try {
    const res = await fetch('/results');
    adminDataCache = await res.json();
  } catch(e) { adminDataCache = []; }
  
  const total   = adminDataCache.length;
  const avg     = total ? Math.round(adminDataCache.reduce((s,r)=>s+parseFloat(r.percentage),0)/total) : 0;
  const passed  = adminDataCache.filter(r=>parseFloat(r.percentage)>=60).length;
  const top     = total ? Math.max(...adminDataCache.map(r=>parseFloat(r.percentage))) : 0;
  
  document.getElementById('st-total').textContent  = total;
  document.getElementById('st-avg').textContent    = avg + '%';
  document.getElementById('st-passed').textContent = passed;
  document.getElementById('st-top').textContent    = top + '%';
  filterAdminTable();
}

function filterAdminTable() {
  const q   = (document.getElementById('adm-search')?.value || '').toLowerCase();
  const fil = adminDataCache.filter(r => r.name.toLowerCase().includes(q) || r.reg.toLowerCase().includes(q));
  const tbody = document.getElementById('adm-tbody');
  
  if (!fil.length) {
    tbody.innerHTML = \\\`<tr><td colspan="8"><div class="empty-state"><div class="icon">📋</div><p>\\\${adminDataCache.length===0?'No results yet.':'No match found.'}</p></div></td></tr>\\\`;
    return;
  }
  
  tbody.innerHTML = [...fil].map((r,idx) => {
    const pct = parseFloat(r.percentage);
    const bc   = pct>=80?'hi':pct>=60?'mid':'lo';
    const date = new Date(r.created_at).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
    return \\\`<tr>
      <td>\\\${idx+1}</td>
      <td><strong>\\\${r.name}</strong></td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:0.8rem;background:var(--gray-100);padding:0.25rem 0.5rem;border-radius:4px">\\\${r.reg}</td>
      <td>\\\${r.class}</td>
      <td><span class="badge \\\${bc}">\\\${r.correct}/30</span></td>
      <td><strong>\\\${r.grade}</strong></td>
      <td>\\\${pct}%</td>
      <td style="font-size:0.78rem;color:var(--gray-400)">\\\${date}</td>
    </tr>\\\`;
  }).join('');
}

function exportCSV() {
  if (!adminDataCache.length) { alert('No data to export.'); return; }
  let csv = 'Student Name,Registration No.,Section,Correct,Grade,Percentage,Date\\n';
  adminDataCache.forEach(r => {
    csv += \\\`"\\\${r.name}","\\\${r.reg}","\\\${r.class}",\\\${r.correct},"\\\${r.grade}",\\\${r.percentage},"\\\${new Date(r.created_at).toLocaleDateString('en-IN')}"\\n\\\`;
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download = 'CLA2_EnvSci_Results_SRMIST.csv';
  a.click();
}

function clearData() {
  alert('For security reasons, database records cannot be cleared from the frontend. Please contact the Database Administrator to perform this action.');
}

const QUESTIONS = [
  { text:"What is the primary cause of air pollution in urban areas?", options:["Vehicle emissions and industrial activities","Natural dust storms","Agricultural practices","Forest fires only"], answer:0 },
  { text:"Which of the following is a renewable source of energy?", options:["Coal","Natural gas","Solar energy","Petroleum"], answer:2 },
  { text:"What is the primary role of forests in the environment?", options:["Storing water only","Producing oxygen and absorbing carbon dioxide","Creating wind","Preventing earthquakes"], answer:1 },
  { text:"Which gas is primarily responsible for global warming?", options:["Oxygen","Nitrogen","Carbon dioxide","Helium"], answer:2 },
  { text:"What is the main cause of water pollution?", options:["Fish swimming","Industrial waste and sewage","Sunlight","Rainfall"], answer:1 },
  { text:"Which of the following is a biodegradable waste?", options:["Plastic bags","Glass bottles","Vegetable peels","Metal cans"], answer:2 },
  { text:"What is the main benefit of recycling?", options:["Increase pollution","Reduce landfill waste and conserve resources","Create more waste","Increase energy consumption"], answer:1 },
  { text:"Which organism helps decompose dead matter in the ecosystem?", options:["Herbivores","Carnivores","Decomposers","Omnivores"], answer:2 },
  { text:"What is the main cause of soil degradation?", options:["Proper farming practices","Excessive use of pesticides and erosion","Tree plantation","Crop rotation"], answer:1 },
  { text:"Which renewable energy source uses wind?", options:["Hydroelectric power","Solar panels","Wind turbines","Geothermal energy"], answer:2 },
  { text:"What is the ozone layer responsible for?", options:["Producing oxygen","Protecting from UV radiation","Creating weather","Storing water"], answer:1 },
  { text:"Which activity contributes most to deforestation?", options:["Tree planting","Forest conservation","Commercial logging and agriculture","Wildlife protection"], answer:2 },
  { text:"What is the primary source of plastic pollution in oceans?", options:["Natural decomposition","Fish waste","Single-use plastics and improper disposal","Algae growth"], answer:2 },
  { text:"Which of the following is a method to reduce carbon footprint?", options:["Using more vehicles","Planting trees and using public transport","Burning waste","Using plastic bags"], answer:1 },
  { text:"What is the main cause of extinction of species?", options:["Natural evolution","Habitat loss and environmental degradation","Animal migration","Plant growth"], answer:1 },
  { text:"Which pollutant causes acid rain?", options:["Nitrogen and sulfur oxides","Oxygen","Carbon","Hydrogen"], answer:0 },
  { text:"What is the importance of wetlands?", options:["Useless areas","Breeding grounds and water filtration areas","Only for agriculture","Sources of pollution"], answer:1 },
  { text:"Which practice helps in water conservation?", options:["Wasting water","Rainwater harvesting and using water efficiently","Dumping waste in water","Burning water"], answer:1 },
  { text:"What is the primary source of methane emissions?", options:["Vehicle emissions","Industrial processes and agriculture","Photosynthesis","Ocean waves"], answer:1 },
  { text:"Which of the following is NOT a renewable resource?", options:["Wind","Solar energy","Coal","Hydroelectric power"], answer:2 },
  { text:"What is the main cause of indoor air pollution?", options:["Rain","Cooking fumes, smoking, and poor ventilation","Sunlight","Plant growth"], answer:1 },
  { text:"Which activity promotes sustainable development?", options:["Over-consumption","Organic farming and environmental protection","Waste generation","Resource depletion"], answer:1 },
  { text:"What is the main effect of plastic pollution on marine life?", options:["No effect","Entanglement and ingestion leading to harm","Enhanced growth","Improved health"], answer:1 },
  { text:"Which of the following reduces greenhouse gas emissions?", options:["Increasing fossil fuel use","Using renewable energy and energy efficiency","Deforestation","Industrial expansion"], answer:1 },
  { text:"What is the primary purpose of National Parks?", options:["Urban development","Conservation of biodiversity and natural resources","Industrial activities","Agricultural expansion"], answer:1 },
  { text:"Which pollutant affects the respiratory system most?", options:["Water vapor","Nitrogen gas","Particulate matter and sulfur dioxide","Oxygen"], answer:2 },
  { text:"What is the main benefit of composting?", options:["Creating pollution","Producing nutrient-rich fertilizer","Wasting time","Generating heat only"], answer:1 },
  { text:"Which action helps prevent soil erosion?", options:["Removing all vegetation","Planting trees and terrace farming","Intensive tilling","Using chemicals only"], answer:1 },
  { text:"What is the main source of noise pollution in cities?", options:["Birds singing","Wind blowing","Traffic and industrial activities","Natural rainfall"], answer:2 },
  { text:"Which of the following best represents sustainable agriculture?", options:["Using only chemical pesticides","Organic farming with crop rotation","Maximum use of water","Monoculture farming"], answer:1 }
];
</script>
</body>
</html>`;

fs.writeFileSync('index.html', rawHtml);
console.log('index.html written successfully.');
