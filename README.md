# Umnik

Umnik is a unified personal workspace concept with an email-inspired interface, contacts, calendar and files.

## Current status

This repository currently contains a responsive front-end prototype. It includes a Canva-inspired visual direction with Umnik's own purple identity, a mail list, folder navigation, search, star/filter interactions, a compose dialog and workspace widgets.

## Run locally

Open `index.html` in a modern browser. No build step is required.

## Important

The current prototype uses sample messages and local browser interactions only. It does not yet connect to Gmail or any mail provider, and it cannot deliver or receive real email. A secure backend, account system, database, mail-provider integration and deployment configuration are still required for production email functionality.

## Brand

Product name: **Umnik**. The interface uses an original Umnik identity and is visually inspired by the colorful, approachable feel of creative workspace products; it does not use Canva branding or assets.


## Incoming-mail sync contract

The browser checks the authenticated Umnik inbox on a randomized 1–5 second interval and inserts new messages without a page refresh. Checks pause while the tab is hidden and resume when the user returns.

The backend endpoint must be implemented before real incoming email can appear:

- `GET /api/mail/inbox?after=<ISO-8601 timestamp or backend cursor>`
- Require a valid Umnik session; return `401` when unauthenticated.
- Return JSON shaped like `{ "messages": [{ "id": "unique-id", "from_name": "Sender", "from_email": "sender@example.com", "subject": "Subject", "preview": "Short preview", "body": "Message body", "received_at": "2026-12-31T12:00:00Z" }], "next_cursor": "optional-cursor" }`.
- Only return messages belonging to the signed-in user and newer than the supplied cursor.
- A mail-ingestion service must receive mail from the configured domain/provider, persist it, and expose it through this endpoint. Provider credentials must remain server-side.

The 1–5 second interval is the app's refresh target after a message reaches the Umnik backend. It cannot guarantee that an external sender's mail provider delivers the message within that time.
