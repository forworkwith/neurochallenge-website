# Connect the NeuroChallenge demo request form

The website is ready to submit demo requests through Formspree. The live form endpoint is intentionally not committed to the repository.

## 1. Create a Formspree form

1. Sign in to [Formspree](https://formspree.io/).
2. Create a new form for NeuroChallenge demo requests.
3. Set the notification recipient to the team's approved inbox (for example, `info@neurochallenge.ir`).
4. Copy the form endpoint. It looks like `https://formspree.io/f/xxxxxxxx`.

## 2. Add the endpoint to the local Codespace

Create a file named `.env.local` in the repository root and add:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

Replace the example endpoint with the real one from Formspree. Do not commit `.env.local`.

Restart the Vite server after changing environment variables:

```bash
Ctrl+C
npm run dev -- --host 0.0.0.0
```

## 3. Configure the deployed website

Add the same variable, `VITE_FORMSPREE_ENDPOINT`, to the deployment platform's environment variables, then rebuild/redeploy the site.

## 4. Verify

Submit a test request using an address you control. Confirm that Formspree receives it and the notification reaches the intended team inbox. Also test the validation and error states.

Until a real endpoint is configured, the form intentionally shows a clear not-connected message and provides the team's email address as a fallback.
