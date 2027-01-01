# Bapu School — voice receptionist trial

A free, mobile-friendly **simulator**, not a live telephone integration. This repository lets you test what a parent hears and what the school office sees before accepting an inquiry. It does not answer, divert, or transfer Jio cellular calls. Do not turn on Jio call forwarding for this prototype.

## Quick start (macOS / Linux / Windows)

Requires Python 3.10+; no Python packages or API keys.

```sh
python3 server.py
```

Open http://127.0.0.1:8000. On Windows, use `py server.py` if needed.

1. Select Unknown caller and Simulate 10 AM.
2. Start simulated call, listen to the menu, then select options 1–5.
3. Enter fictional name, class or context, and reason. Voice dictation is optional and may use the browser provider's speech service.
4. Submit to view the summary and choose Accept, Callback, or Decline.
5. Repeat at Simulate 7 PM and test an approved staff contact.

The hours are 9 AM inclusive to 5 PM exclusive, every day in this trial. Staff are exempt; parents (even saved contacts) are screened. Approved staff is a manually selected scenario, not actual caller authentication. Browser speech playback uses installed voices; the visible prompts and typing work if voice features are unavailable. No actual caller data is persisted; activity is in-memory until reload.

## GitHub Pages deployment — free

Create a new empty public GitHub repo called `bapu-school-receptionist`. From this directory:

```sh
git init
git add .
git commit -m "Initial school receptionist trial"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bapu-school-receptionist.git
git push -u origin main
```

In GitHub, open repository **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, choose **main**, folder **/ (root)**, and Save. Once published, open the displayed Pages URL on the Redmi phone. No Python service runs on GitHub Pages; this version uses a deterministic, extractive summary and mock calls. Never enter real school or student information on the public demo.

## Optional real AI summary on your own computer

Install Ollama separately (https://ollama.com). Pull a lightweight model appropriate for your machine:

```sh
ollama pull qwen2.5:1.5b
OLLAMA_MODEL=qwen2.5:1.5b python3 server.py
```

Make sure Ollama is running on its default local port before starting the server. Open the localhost URL. The server sends only the fictional reason and category to the local model; it falls back to a rule-based preview on timeout/error. The model output can be wrong; verify against the caller's statement. Windows PowerShell: set `$env:OLLAMA_MODEL="qwen2.5:1.5b"` then run `py server.py`. Model download and performance depend on your computer. Optional backend is bound to loopback and deliberately not production-ready.

## Test the routing logic

Requires Node.js 20 or later.

```sh
node --test tests/*.test.mjs
```

## Later: real Jio calls on Redmi Note 11S

This trial is intentionally independent of the SIM. Android's normal call screening APIs do not provide the bidirectional cellular audio pipeline needed for custom IVR and transcription.

To go live, arrange an authorized Indian telephony provider or a compatible, carrier-approved gateway, and test a separate inbound test number before touching the school line. The provider must support receiving original caller ID, DTMF, speech capture, a hold/bridge workflow and callback events. If the existing Jio number forwards all calls to the provider, transferring back to that same number will create a loop. A second SIM or supported SIP/VoIP endpoint would be the destination for accepted calls. Confirm plan eligibility, provider requirements and any costs first. A second SIM is not required for this demo.

Production integration must implement authenticated webhooks, a per-call state machine, caller notification/consent for transcription, staff dashboard authentication, secure notifications, timeout and safe fallback, and a documented escalation policy for urgent student safety inquiries. Do not treat caller ID as proof of identity; do not auto-escalate or reject based solely on LLM output. Do not put phone numbers, credentials, contact exports or student data in GitHub. The sample staff bypass and office-hours rule are configurable policy decisions to review before deployment.

## Files

- `index.html`, `style.css`, `app.mjs`: static mobile-friendly simulator.
- `logic.mjs`: categories, deterministic routing, summary fallback.
- `server.py`: local optional Ollama endpoint and static server.
- `tests/logic.test.mjs`: routing and summary tests.
