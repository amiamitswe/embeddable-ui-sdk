# Embeddable UI SDK

A small JS SDK a merchant adds with one script tag. It holds a live connection to
a backend and renders a **toast**, **modal**, or **banner** when the backend sends
a trigger — isolated from the host page's CSS and themed from the merchant's config.

```
sdk/      the embed (vanilla JS, bundled with Vite)
server/   the trigger source (Node + Express, SSE)
demo/     a "merchant site" with hostile CSS to test isolation
```

## Run it

Node 18+. Run everything from the project root.

```bash
# 1. build the SDK  → sdk/dist/sdk.iife.js
cd sdk && npm install && npm run build && cd ..

# 2. start the server (keep running)  → http://localhost:4000
cd server && npm install && npm start

# 3. serve the project (new terminal, from the root)
npx serve .
```

Open **http://localhost:3000/demo/** — note the trailing slash (`serve` drops
`.html`, so `/demo/index.html` 404s), and run `serve` from the **root** so the demo
can load `../sdk/dist`.

Trigger a widget from the demo buttons, or directly:

```bash
curl -X POST http://localhost:4000/trigger -H "Content-Type: application/json" \
  -d '{ "merchantId": "m_abc123", "component": "toast",
        "payload": { "title": "You earned $5!", "body": "Spend it next order" } }'
```

## Merchant setup

```html
<script>
  window.YourSdk = { config: {
    theme:  { primary: "#7C3AED", fontFamily: "Inter, sans-serif", borderRadius: "12px" },
    labels: { dismiss: "Close", cta: "Claim now" },
  }};
</script>
<script src="sdk.js" data-merchant-id="m_abc123" async></script>
```

Only `data-merchant-id` is required; all config is optional and falls back to
defaults (`sdk/src/config.js`). Theme tokens and labels are the only thing driving
look and copy — no hardcoded colors or strings in the components.

## Decisions

- **Shadow DOM for isolation.** `:host { all: initial !important }` keeps the host's
  CSS out (shadow `!important` beats the page), and our styles stay in. Chosen over
  an iframe because the widgets are a full-screen overlay that's click-through
  except on the widget — `pointer-events` does that in one document but not across
  an iframe. Fine here since the threat is hostile CSS, not hostile JS.
- **SSE for transport.** Triggers only go server → client, which is what SSE is for:
  plain HTTP, tiny format, auto-reconnect. WebSocket is two-way overkill; long-poll
  is wasteful.
- **No framework.** Plain JS keeps the bundle ~2.9 KB gzipped (well under 30 KB) and
  builds to one script with CSS inlined — no build step for the merchant.

## With more time

- Server keys clients by `merchantId`, so a second tab overwrites the first — use a
  per-connection id and broadcast to all of a merchant's clients.
- Real reconnection with backoff (today the SDK closes the stream on error).
- Event API for the host (`sdk.on('modal:dismissed', …)`), client-side dedup,
  TypeScript types, and tests for the config merge + isolation.

No auth, persistence, or rate-limiting — out of scope here.
