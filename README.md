# Portfolio

## Contact form email

The contact form sends messages through Resend to `site.email` (`2003hirusha@gmail.com`) by default. To enable delivery, add a Resend API key to `.env.local` and to your deployment's environment variables:

```env
RESEND_API_KEY=re_your_api_key
```

You can optionally override the recipient with `CONTACT_TO_EMAIL`. For production, configure `CONTACT_FROM_EMAIL` with a sender address on a domain verified with Resend. The default sender is Resend's test sender.

Alternatively, set `FORMSPREE_URL` to a configured Formspree endpoint instead of using Resend.
