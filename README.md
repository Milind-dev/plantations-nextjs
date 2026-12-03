# Next.js + Firebase Phone OTP + Docker

This project uses Firebase **Phone Authentication** (SMS OTP). It is not Firebase Cloud Messaging (FCM), which is used for push notifications.

## 1. Firebase Console setup

Open https://console.firebase.google.com/project/plantation-otp/authentication

1. Select **Authentication** → **Sign-in method**.
2. Enable **Phone** as a sign-in provider and save.
3. Open **Authentication** → **Settings** → **Authorized domains**.
4. Make sure `localhost` is present.
5. Optional for development: under **Phone numbers for testing**, add your test phone number and a fixed six-digit code. Firebase will accept that code without sending an SMS.

## 2. Firebase config

The Firebase Web App configuration supplied with the request is already added in `src/lib/firebase.ts`. You do not need `.env.local` or Docker build arguments for this version.

If Firebase still reports `auth/invalid-api-key`, open Firebase Console → Project settings → General → Your apps → Web app, copy the current `apiKey`, and replace the `apiKey` value in `src/lib/firebase.ts`. Also confirm the Firebase project is `plantation-otp` and the web app still exists.

The Firebase web API key is a client-side project identifier, not an admin secret. Never put service-account private keys in a browser app.

## 3. Run without Docker

Install Node.js 20 or newer, then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 4. Run with Docker

Start Docker Desktop first, then from this project folder:

```bash
docker compose up --build
```

Open http://localhost:3000

Stop the container:

```bash
docker compose down
```

## 5. How login works

1. Enter a phone number in international format, for example `+919876543210`.
2. Complete the reCAPTCHA.
3. Click **Send OTP**. Firebase sends the SMS.
4. Enter the six-digit code and click **Verify OTP**.
5. Firebase signs the user in; the verified phone number appears on screen.

The actual SMS OTP is not shown in the app. Use Firebase test phone numbers for predictable local testing. SMS delivery can depend on Firebase quotas, billing, region availability, and anti-abuse controls.
