// ══════════════════════════════════════════════════════════
//  EmployWise Support Ticket Agent — Core Engine
// ══════════════════════════════════════════════════════════

const KNOWLEDGE_BASE = {
  AUTH_FAILURE: [
    { keywords: ['forgot', 'forget', 'password', 'reset password'], response: "Quick fix: hit 'Forgot Password' on the login page, pop in your email, and you'll get a reset link within a couple of minutes. If it doesn't show up, check your spam folder.", resolution: "Self-service password reset flow" },
    { keywords: ['locked', 'lock', 'account locked', 'locked out', 'too many attempts'], response: "That's frustrating -- looks like your account got locked from too many attempts. This one needs a human to look at, so I've flagged it. Someone will get you back in within 30 minutes.", resolution: "Account lockout -- requires admin unlock", forceEscalate: true, escalationReason: "Account locked -- requires admin intervention to unlock" },
    { keywords: ['login', 'log in', 'cant login', 'cannot login', 'unable to login', 'sign in', 'signin'], response: "That's annoying -- here's the fix: clear your browser cache and cookies, then try logging in again. If it's still not working, use the 'Forgot Password' link to reset your credentials.", resolution: "Login troubleshooting -- cache clear + password reset" },
    { keywords: ['sso', 'single sign', 'okta', 'saml', 'azure ad', 'identity provider'], response: "SSO issues usually come from the identity provider side. Check with your IT admin that the integration's still active. I've flagged this for our team to dig into as well -- someone will follow up.", resolution: "SSO failure -- escalated to integration team", forceEscalate: true, escalationReason: "SSO/IdP failure -- requires integration team review" },
    { keywords: ['otp', 'two factor', '2fa', 'mfa', 'verification code', 'authenticator'], response: "Not getting your 2FA code is a pain. Make sure your authenticator app's time is synced. If that doesn't sort it, you'll need a backup code from your admin -- I've flagged this to speed things up.", resolution: "2FA/MFA issue -- escalated for backup code", forceEscalate: true, escalationReason: "2FA access issue -- may need backup code generation" },
    { keywords: ['expired', 'password expired', 'credential expired'], response: "Your password's expired -- it happens. Quick fix: click 'Forgot Password' on the login page and set a new one. The reset link goes to your registered email.", resolution: "Expired password -- self-service reset" },
  ],
  FEATURE_QUERY: [
    { keywords: ['leave', 'leave balance', 'remaining leave', 'pto', 'time off'], response: "You can find it under Employee Self-Service. Click 'Leave Management' in the left menu, then 'Leave Balance' -- it'll show you everything: available, used, and pending.", resolution: "Navigation guidance -- Leave Management module" },
    { keywords: ['payslip', 'pay slip', 'salary slip', 'paycheck'], response: "Head to Employee Self-Service, then Payroll, then Payslips. Pick your month and year, and hit the download icon. They're usually up after the 1st of each month.", resolution: "Navigation guidance -- Payroll/Payslips module" },
    { keywords: ['attendance', 'check in', 'checkin', 'punch', 'clock in', 'timesheet'], response: "Go to Employee Self-Service, then Attendance, then My Attendance. You can see your daily log, fix any missed entries, and export the whole thing if you need it.", resolution: "Navigation guidance -- Attendance module" },
    { keywords: ['apply leave', 'request leave', 'submit leave', 'leave application'], response: "Employee Self-Service, then Leave Management, then Apply Leave. Pick your leave type, set the dates, add a reason, and submit. Your manager gets notified automatically.", resolution: "Navigation guidance -- Leave application flow" },
    { keywords: ['directory', 'employee directory', 'find employee', 'org chart', 'organization'], response: "The Employee Directory is in the main menu under Directory. You can search by name, department, or designation. There's an Org Chart view in there too if you need it.", resolution: "Navigation guidance -- Employee Directory" },
    { keywords: ['report', 'reports', 'analytics', 'dashboard', 'metrics'], response: "Reports live under Analytics in the main nav. Pick the type (HR, Payroll, Attendance), set your date range and filters, then hit Generate. You can export as PDF or Excel.", resolution: "Navigation guidance -- Analytics & Reports" },
    { keywords: ['download', 'export', 'letter', 'offer letter', 'certificate'], response: "All your documents are under Employee Self-Service, then My Documents. You'll see your letters, certificates, and everything else listed there -- just hit the download icon.", resolution: "Navigation guidance -- Document downloads" },
    { keywords: ['onboarding', 'new hire', 'joining', 'welcome'], response: "Your onboarding checklist is under Employee Self-Service, then Onboarding. Work through each step -- doc uploads, IT setup form, policy acknowledgments. It's all laid out there.", resolution: "Navigation guidance -- Onboarding module" },
    { keywords: ['holiday', 'holidays', 'holiday list', 'calendar'], response: "The holiday list is under Leave Management, then Holiday List. You can filter by your location and download it if you want a copy.", resolution: "Navigation guidance -- Holiday calendar" },
    { keywords: ['notification', 'notifications', 'alert', 'alerts', 'bell'], response: "Click the bell icon in the top-right corner to see your notifications. If you want to change what you get pinged about, go to Profile, then Settings, then Notification Preferences.", resolution: "Navigation guidance -- Notification settings" },
  ],
  ACCOUNT_CONFIG: [
    { keywords: ['update profile', 'change name', 'edit profile', 'personal details', 'phone number', 'email update', 'address'], response: "You can update most things yourself -- go to Employee Self-Service, then My Profile, then Edit. Phone, address, emergency contacts are all yours to change. Name or email changes need HR to sign off though.", resolution: "Self-service profile update (some fields need admin)" },
    { keywords: ['permission', 'permissions', 'access', 'role', 'roles', 'admin access', 'manager access'], response: "Permission changes can't be done self-service -- that needs your admin. I've flagged it for them. They'll handle it from the Admin Console.", resolution: "Role/permission change -- escalated to admin", forceEscalate: true, escalationReason: "Role/permission change requires admin action" },
    { keywords: ['department', 'transfer', 'department change', 'team change', 'move department'], response: "Department transfers have to go through HR. I've flagged this for your HR admin and they'll process it from their end.", resolution: "Department change -- escalated to HR admin", forceEscalate: true, escalationReason: "Department transfer requires HR admin processing" },
    { keywords: ['manager', 'reporting', 'reporting manager', 'supervisor', 'change manager'], response: "Reporting manager changes need HR to action. I've flagged it -- they'll update it in the system and it'll reflect on your profile once it's done.", resolution: "Manager change -- escalated to HR admin", forceEscalate: true, escalationReason: "Reporting manager change requires HR action" },
    { keywords: ['deactivate', 'delete account', 'close account', 'offboarding'], response: "Account deactivation is part of the offboarding process, so HR needs to handle it. I've flagged this for them to pick up.", resolution: "Account deactivation -- escalated to HR", forceEscalate: true, escalationReason: "Account deactivation requires HR admin action" },
  ],
  DATA_ISSUE: [
    { keywords: ['wrong', 'incorrect', 'error', 'mismatch', 'discrepancy', 'missing', 'not showing', 'not displayed', 'payroll', 'salary wrong', 'wrong amount', 'sync', 'sync fail', 'data missing', 'duplicate', 'blank', 'empty'], response: "That doesn't look right. This one needs a human to look at -- I've flagged it and someone will get back to you within 24 hours.", resolution: "Data issue -- escalated to specialist team" },
  ],
};

const INTENT_KEYWORDS = {
  AUTH_FAILURE: ['password', 'login', 'log in', 'sign in', 'signin', 'forgot', 'locked', 'lockout', 'lock out', 'sso', 'single sign', 'authenticate', 'authentication', 'credential', 'otp', '2fa', 'mfa', 'two factor', 'cant access', 'access denied', 'unauthorized', 'expired', 'reset', 'token'],
  FEATURE_QUERY: ['how to', 'how do i', 'where can i', 'where is', 'find', 'navigate', 'see my', 'view my', 'check my', 'download', 'export', 'apply for', 'submit', 'leave balance', 'payslip', 'attendance', 'report', 'directory', 'calendar', 'holiday', 'onboarding', 'notification', 'help', 'guide', 'step by step'],
  ACCOUNT_CONFIG: ['update profile', 'change name', 'edit profile', 'modify', 'permission', 'role', 'department', 'transfer', 'manager', 'supervisor', 'deactivate', 'config', 'setting', 'assign', 'designation', 'access level'],
  DATA_ISSUE: ['wrong', 'incorrect', 'error', 'mismatch', 'discrepancy', 'missing', 'not showing', 'sync', 'duplicate', 'payroll', 'salary wrong', 'wrong amount', 'wrong salary', 'data missing', 'blank', 'corrupted', 'not updated', 'old data', 'stale', 'not matching', 'shows wrong', 'showing wrong', 'wrong number', 'wrong data', 'wrong value'],
};

// Complaint indicators — words that signal something is broken/wrong (boost DATA_ISSUE)
const COMPLAINT_INDICATORS = ['wrong', 'incorrect', 'error', 'not right', 'issue', 'problem', 'broken', 'bug', 'mismatch', 'discrepancy', 'not correct', 'shows wrong', 'showing wrong'];
// Data-domain terms — when combined with complaint indicators, strongly signal DATA_ISSUE
const DATA_DOMAIN_TERMS = ['payroll', 'salary', 'pay', 'amount', 'data', 'record', 'number', 'balance', 'attendance', 'leave count', 'tax', 'deduction', 'reimbursement', 'overtime', 'hours'];

// ── Classifier ──
function classifyTicket(text) {
  const lower = text.toLowerCase().trim();
  const scores = {};

  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    let score = 0;
    let matches = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        score += kw.split(' ').length; // multi-word phrases score higher
        matches++;
      }
    }
    scores[intent] = { score, matches };
  }

  // Priority boost: if complaint indicator + data domain term co-occur → boost DATA_ISSUE
  const hasComplaint = COMPLAINT_INDICATORS.some(w => lower.includes(w));
  const hasDataDomain = DATA_DOMAIN_TERMS.some(w => lower.includes(w));
  if (hasComplaint && hasDataDomain) {
    scores.DATA_ISSUE = scores.DATA_ISSUE || { score: 0, matches: 0 };
    scores.DATA_ISSUE.score += 5; // strong boost
    scores.DATA_ISSUE.matches += 2;
  }

  // Penalize FEATURE_QUERY if complaint indicators are present (not asking "how to", complaining)
  if (hasComplaint && scores.FEATURE_QUERY) {
    const hasQuestionPattern = /\b(how to|how do i|where can|where is|how can)\b/.test(lower);
    if (!hasQuestionPattern) {
      scores.FEATURE_QUERY.score = Math.max(0, scores.FEATURE_QUERY.score - 3);
    }
  }

  // Find winning intent
  let bestIntent = 'OTHER';
  let bestScore = 0;
  let totalMatches = 0;
  for (const [intent, { score, matches }] of Object.entries(scores)) {
    totalMatches += matches;
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  // Confidence calculation
  let confidence = 0;
  if (totalMatches > 0 && bestScore > 0) {
    const dominance = bestScore / Math.max(Object.values(scores).reduce((s, v) => s + v.score, 0), 1);
    const matchDepth = Math.min(scores[bestIntent].matches / 3, 1);
    confidence = Math.round((dominance * 0.6 + matchDepth * 0.4) * 100) / 100;
    confidence = Math.min(Math.max(confidence, 0.3), 0.99);
  } else {
    confidence = 0.2;
    bestIntent = 'OTHER';
  }

  return { intent: bestIntent, confidence };
}

// ── Response generator ──
function generateResponse(text, intent) {
  const lower = text.toLowerCase();
  const articles = KNOWLEDGE_BASE[intent] || [];
  let bestArticle = null;
  let bestMatchCount = 0;

  for (const article of articles) {
    let matchCount = 0;
    for (const kw of article.keywords) {
      if (lower.includes(kw)) matchCount++;
    }
    if (matchCount > bestMatchCount) {
      bestMatchCount = matchCount;
      bestArticle = article;
    }
  }

  if (bestArticle) {
    return {
      response: bestArticle.response,
      resolution_path: bestArticle.resolution,
      forceEscalate: bestArticle.forceEscalate || false,
      escalationReason: bestArticle.escalationReason || '',
      kbMatch: true,
    };
  }

  // No KB match -- conversational fallbacks per intent
  const fallbacks = {
    AUTH_FAILURE: { response: "Sounds like you're locked out. Try the 'Forgot Password' link on the login page first. If that doesn't sort it, I've flagged this and someone will jump in to help.", resolution: "Auth issue -- no specific KB match, escalated" },
    FEATURE_QUERY: { response: "Not sure on that one off the top of my head. I've passed it along to the team and they'll get back to you with the exact steps.", resolution: "Feature query -- no specific KB match, escalated" },
    ACCOUNT_CONFIG: { response: "That's going to need an admin to handle. I've flagged it for the right person -- they'll take care of it.", resolution: "Account config -- no specific KB match, escalated" },
    DATA_ISSUE: { response: "That doesn't look right. This one needs a human to look at -- I've flagged it and someone will get back to you within 24 hours.", resolution: "Data issue -- escalated to specialist" },
    OTHER: { response: "This one needs a human to look at -- I've flagged it and someone will get back to you shortly.", resolution: "Unclassified -- escalated for manual review" },
  };

  const fb = fallbacks[intent] || fallbacks.OTHER;
  return { response: fb.response, resolution_path: fb.resolution, forceEscalate: true, escalationReason: `No KB match for ${intent} -- requires manual review`, kbMatch: false };
}

// ── Build final result ──
function processTicket(text, userContext) {
  const { intent, confidence } = classifyTicket(text);
  const gen = generateResponse(text, intent);

  let escalate = false;
  let escalationReason = '';

  // DATA_ISSUE always escalates
  if (intent === 'DATA_ISSUE') {
    escalate = true;
    escalationReason = 'Data issues always require human investigation';
  }
  // Low confidence
  if (confidence < 0.75) {
    escalate = true;
    escalationReason = escalationReason ? escalationReason : `Low confidence (${confidence}) — requires human review`;
  }
  // Force escalate from KB article
  if (gen.forceEscalate) {
    escalate = true;
    escalationReason = escalationReason || gen.escalationReason;
  }
  // No KB match
  if (!gen.kbMatch) {
    escalate = true;
    escalationReason = escalationReason || gen.escalationReason;
  }

  return {
    intent,
    confidence,
    response: gen.response,
    escalate,
    escalation_reason: escalate ? escalationReason : '',
    resolution_path: gen.resolution_path,
  };
}

// ── History ──
function loadHistory() {
  try { return JSON.parse(localStorage.getItem('ew_ticket_history') || '[]'); }
  catch { return []; }
}

function saveHistory(history) {
  localStorage.setItem('ew_ticket_history', JSON.stringify(history));
}

function addToHistory(ticket, result) {
  const history = loadHistory();
  history.unshift({ id: Date.now(), ticket, result, timestamp: new Date().toISOString() });
  if (history.length > 50) history.pop();
  saveHistory(history);
  return history;
}

// ── Syntax-highlighted JSON ──
function syntaxHighlightJSON(obj) {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, (match) => {
    let cls = 'json-number';
    if (/^"/.test(match)) {
      cls = /:$/.test(match) ? 'json-key' : 'json-string';
    } else if (/true|false/.test(match)) {
      cls = 'json-boolean';
    }
    return `<span class="${cls}">${match}</span>`;
  });
}

// ── DOM Helpers ──
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function showToast(message, type = 'success') {
  const existing = $('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '[OK]' : '[i]'}</span> ${message}`;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.animation = 'toastOut 0.3s ease-out forwards'; setTimeout(() => toast.remove(), 300); }, 2500);
}

// ── Render history ──
function renderHistory() {
  const history = loadHistory();
  const list = $('#history-list');
  const countEl = $('#history-count');

  countEl.textContent = history.length;

  if (history.length === 0) {
    list.innerHTML = `<div class="history-empty"><div class="history-empty-icon"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="6" width="32" height="36" rx="2" stroke-width="1.2"/><line x1="14" y1="16" x2="34" y2="16" stroke-width="1.2"/><line x1="14" y1="22" x2="34" y2="22" stroke-width="1.2"/><line x1="14" y1="28" x2="28" y2="28" stroke-width="1.2"/></svg></div><div class="history-empty-text">No tickets processed yet</div></div>`;
    return;
  }

  const confColor = (c) => c >= 0.85 ? 'var(--success)' : c >= 0.6 ? 'var(--warning)' : 'var(--error)';

  list.innerHTML = history.map(h => {
    const time = new Date(h.timestamp);
    const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = time.toLocaleDateString([], { month: 'short', day: 'numeric' });
    const pct = (h.result.confidence * 100).toFixed(0);
    return `
      <div class="history-item ${h.result.intent}" data-id="${h.id}">
        <div class="history-item-header">
          <span class="history-item-intent">${h.result.intent}</span>
          <span class="history-item-time">${dateStr} ${timeStr}</span>
        </div>
        <div class="history-item-text">${escapeHtml(h.ticket)}</div>
        <div class="history-item-footer">
          ${h.result.escalate ? '<span class="history-escalated-badge">Escalated</span>' : ''}
          <span class="history-confidence">${pct}%</span>
        </div>
        <div class="history-confidence-bar"><div class="history-confidence-fill" style="width:${pct}%;background:${confColor(h.result.confidence)}"></div></div>
      </div>`;
  }).join('');

  // Click to load history item
  list.querySelectorAll('.history-item').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.id);
      const item = history.find(h => h.id === id);
      if (item) {
        $('#ticket-input').value = item.ticket;
        displayResult(item.result);
      }
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ── Display result ──
function displayResult(result) {
  const panel = $('#result-panel');
  const empty = $('#empty-state');
  empty.classList.add('hidden');
  panel.classList.remove('hidden');
  panel.innerHTML = '';

  // Notification bar
  const barClass = result.escalate ? 'escalated' : 'resolved';
  const barText = result.escalate ? `Escalated: ${result.escalation_reason}` : 'Resolved automatically -- no escalation needed';
  panel.innerHTML += `<div class="notification-bar ${barClass}"><span class="notification-bar-icon">${result.escalate ? '!' : '&#10003;'}</span><span>${barText}</span></div>`;

  // Metrics row
  const confClass = result.confidence >= 0.85 ? 'high' : result.confidence >= 0.6 ? 'medium' : 'low';
  panel.innerHTML += `
    <div class="result-metrics">
      <div class="result-metric">
        <div class="metric-label">Intent</div>
        <div class="metric-value"><span class="intent-badge ${result.intent}">${result.intent}</span></div>
      </div>
      <div class="result-metric">
        <div class="metric-label">Confidence</div>
        <div class="metric-value">${(result.confidence * 100).toFixed(0)}%</div>
        <div class="confidence-bar-track"><div class="confidence-bar-fill ${confClass}" style="width: 0%"></div></div>
      </div>
      <div class="result-metric">
        <div class="metric-label">Escalation</div>
        <div class="metric-value" style="color: ${result.escalate ? 'var(--warning)' : 'var(--success)'}">${result.escalate ? 'YES' : 'NO'}</div>
      </div>
    </div>`;

  // User-facing response
  panel.innerHTML += `
    <div class="response-box">
      <div class="response-box-label">User Response</div>
      <div class="response-box-text">${escapeHtml(result.response)}</div>
    </div>`;

  // JSON output
  panel.innerHTML += `
    <div class="json-output">
      <button class="btn-copy" id="btn-copy-json">Copy JSON</button>
      <pre>${syntaxHighlightJSON(result)}</pre>
    </div>`;

  // Animate confidence bar
  requestAnimationFrame(() => {
    setTimeout(() => {
      const fill = panel.querySelector('.confidence-bar-fill');
      if (fill) fill.style.width = `${result.confidence * 100}%`;
    }, 100);
  });

  // Copy button
  panel.querySelector('#btn-copy-json').addEventListener('click', () => {
    navigator.clipboard.writeText(JSON.stringify(result, null, 2)).then(() => {
      const btn = panel.querySelector('#btn-copy-json');
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy JSON'; btn.classList.remove('copied'); }, 1500);
    });
  });

  // Update stats
  updateStats();
}

// ── Stats ──
function updateStats() {
  const history = loadHistory();
  $('#stat-total').textContent = history.length;
  const escalated = history.filter(h => h.result.escalate).length;
  $('#stat-escalated').textContent = escalated;
  const resolved = history.length - escalated;
  $('#stat-resolved').textContent = resolved;
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  renderHistory();
  updateStats();

  const form = $('#ticket-form');
  const input = $('#ticket-input');
  const btn = $('#btn-submit');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    btn.classList.add('loading');
    btn.disabled = true;

    // Simulate processing delay for UX
    setTimeout(() => {
      const result = processTicket(text, {
        role: $('#ctx-role').value,
        department: $('#ctx-dept').value,
        status: $('#ctx-status').value,
      });

      addToHistory(text, result);
      displayResult(result);
      renderHistory();

      btn.classList.remove('loading');
      btn.disabled = false;

      showToast(`Ticket classified as ${result.intent}`);
    }, 600);
  });

  // Ctrl+Enter to submit
  input.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      form.dispatchEvent(new Event('submit'));
    }
  });

  // Clear history
  $('#btn-clear').addEventListener('click', () => {
    if (confirm('Clear all ticket history?')) {
      localStorage.removeItem('ew_ticket_history');
      renderHistory();
      updateStats();
      showToast('History cleared');
    }
  });
});
