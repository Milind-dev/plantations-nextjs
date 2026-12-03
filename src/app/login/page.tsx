"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
  ConfirmationResult,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("+91");
  const [otp, setOtp] = useState("");

  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(
    null,
  );

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    return () => {
      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
    };
  }, []);

  function getRecaptcha() {
    if (!recaptchaRef.current) {
      recaptchaRef.current = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "normal",
          callback: () => setError(""),
          "expired-callback": () => {
            setError("reCAPTCHA expired. Please verify again.");
          },
        },
      );
    }

    return recaptchaRef.current;
  }

  async function handleSendOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const digits = phone.replace(/\D/g, "");

      const normalizedPhone =
        digits.startsWith("91") && digits.length === 12
          ? `+${digits}`
          : digits.length === 10
            ? `+91${digits}`
            : phone.trim();

      if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
        throw new Error("Enter a valid mobile number.");
      }

      const verifier = getRecaptcha();

      const result = await signInWithPhoneNumber(
        auth,
        normalizedPhone,
        verifier,
      );

      setConfirmation(result);
      setMessage("OTP sent successfully.");
    } catch (err) {
      console.error("Send OTP error:", err);

      const firebaseError = err as {
        code?: string;
        message?: string;
      };

      setError(firebaseError.message || "Unable to send OTP.");

      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!confirmation) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const result = await confirmation.confirm(otp.trim());

      if (result.user) {
        setMessage("Login successful!");

        // Redirect to homepage
        router.replace("/");
      }
    } catch (err) {
      console.error("Verify OTP error:", err);

      setError("Invalid or expired OTP. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function changeNumber() {
    setConfirmation(null);
    setOtp("");
    setMessage("");
    setError("");

    recaptchaRef.current?.clear();
    recaptchaRef.current = null;
  }

  return (
    <main className="page">
      <section className="login-card">
        <div className="brand-mark">OTP</div>

        <p className="eyebrow">FIREBASE AUTHENTICATION</p>

        <h1>Phone Number Login</h1>

        <p className="description">
          Enter your mobile number to receive a verification code.
        </p>

        {!confirmation ? (
          <form onSubmit={handleSendOtp} className="form">
            <label htmlFor="phone">Mobile Number</label>

            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+919876543210"
              autoComplete="tel"
              required
            />

            <div id="recaptcha-container" className="recaptcha" />

            <button className="button" type="submit" disabled={busy}>
              {busy ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="form">
            <label htmlFor="otp">Verification Code</label>

            <input
              id="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              required
            />

            <button
              className="button"
              type="submit"
              disabled={busy || otp.length !== 6}
            >
              {busy ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              className="button button-secondary"
              type="button"
              onClick={changeNumber}
              disabled={busy}
            >
              Change Phone Number
            </button>
          </form>
        )}

        {message && <p className="feedback success-message">{message}</p>}

        {error && <p className="feedback error-message">{error}</p>}

        <p className="footnote">
          For development, you can use Firebase test phone numbers and their
          configured test OTP.
        </p>
      </section>
    </main>
  );
}
