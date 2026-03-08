# EmployWise Support Ticket Agent

An AI-powered support ticket classification agent for **EmployWise**, a cloud-based HR automation platform. Built as a standalone browser application -- no server, no dependencies, no build step.

Classifies incoming support tickets into intent categories, generates contextual responses in a human voice, and flags tickets that need escalation.

---

## Screenshots

### Empty State
![Empty state](screenshots/empty-state.png)

### AUTH_FAILURE -- Resolved
Password reset ticket classified with 87% confidence. Self-service response generated, no escalation needed.

![Auth failure result](screenshots/auth-failure.png)

### DATA_ISSUE -- Escalated
Payroll discrepancy flagged as `DATA_ISSUE` at 99% confidence. Automatically escalated -- data issues always require human investigation.

![Data issue escalation](screenshots/data-issue.png)

### FEATURE_QUERY -- Resolved with History
Leave balance query resolved with step-by-step navigation. History sidebar shows all processed tickets with confidence bars and intent-colored accent borders.

![Feature query with history](screenshots/feature-query.png)

---

## Intent Categories

| Intent | Covers | Escalation |
|---|---|---|
| `AUTH_FAILURE` | Password resets, account lockouts, SSO failures, 2FA issues | Auto if locked/SSO/2FA |
| `FEATURE_QUERY` | "How do I..." questions about platform features | Only if no KB match |
| `ACCOUNT_CONFIG` | Profile updates, permission/role changes, department transfers | Admin actions escalated |
| `DATA_ISSUE` | Wrong data, payroll errors, sync failures, missing records | Always escalated |
| `OTHER` | Unrecognized queries | Always escalated |

---

## How It Works

### 1. Classification
Keyword-based NLP engine with scoring. Multi-word phrase matches score higher than single keywords. A priority system detects complaint + data-domain co-occurrence to boost `DATA_ISSUE` classification and penalizes `FEATURE_QUERY` when no question pattern is present.

### 2. Response Generation
Knowledge base of canned responses mapped by intent and keyword match. Responses are written in a colleague-like conversational voice:
- Acknowledges frustration before solving
- Uses contractions ("you'll", "it's", "doesn't")
- Calibrates length by category (auth: 2-3 sentences, data: 2 sentences)
- No corporate bot language, no emojis

### 3. Confidence & Escalation
Confidence score (0.0 -- 1.0) calculated from keyword dominance and match depth. Automatic escalation triggers:
- `DATA_ISSUE` intent (always)
- Confidence below 0.75
- No knowledge base match
- KB entry flagged for forced escalation (account lockouts, SSO, permissions)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | Vanilla CSS (Microsoft Fluent Design System) |
| Logic | Vanilla JavaScript |
| Storage | localStorage (ticket history) |
| Server | None -- runs entirely in-browser |

---

## Design System

Built to match **Microsoft Fluent Design System** aesthetics (Teams, Azure Portal, Dynamics 365):

- **Font**: Segoe UI Variable / Inter
- **Background**: `#1C1C1C`
- **Surface cards**: `#252525` with `1px #333333` borders
- **Primary accent**: `#0078D4` (Microsoft blue)
- **Status colors**: Success `#107C10`, Warning `#F7630C`, Error `#C50F1F`
- **Typography**: 11px 600-weight caps for labels, 14px body, 32px stat numerals

---

## File Structure

```
├── index.html       # Page layout, form, result panel, history sidebar
├── style.css        # Fluent Design token system and component styles
├── app.js           # Classifier, knowledge base, response templates, history
├── screenshots/     # UI screenshots
│   ├── empty-state.png
│   ├── auth-failure.png
│   ├── data-issue.png
│   └── feature-query.png
└── README.md
```

---

## Running Locally

Open `index.html` in any modern browser. That's it.

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Or just double-click the file
```

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + Enter` | Submit ticket |
| `Cmd + Enter` | Submit ticket (macOS) |

---

## JSON Output Format

Every classification returns a structured JSON object:

```json
{
  "intent": "DATA_ISSUE",
  "confidence": 0.99,
  "response": "That doesn't look right. This one needs a human to look at...",
  "escalate": true,
  "escalation_reason": "Data issues always require human investigation",
  "resolution_path": "Data issue -- escalated to specialist team",
  "user_context": {
    "role": "employee",
    "department": "engineering",
    "account_status": "active"
  }
}
```

---

## License

MIT
