"use client";

import { useState, useEffect } from "react";
import styles from "./CallCard.module.css";

type Status = "idle" | "loading" | "success" | "error";

function IndianFlag() {
  return (
    <svg
      width="18"
      height="12"
      viewBox="0 0 18 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="18" height="4" fill="#FF9933" />
      <rect y="4" width="18" height="4" fill="#ffffff" />
      <rect y="8" width="18" height="4" fill="#138808" />
      <circle cx="9" cy="6" r="1.5" fill="#000080" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function CallCard() {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status === "success") {
      const timer = setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(digits);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (phone.length !== 10) {
      setStatus("error");
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    try {
      const res = await fetch(`${apiUrl}/api/call`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: "+91" + phone,
          name: name.trim() || "UPSC Aspirant",
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setMessage(
          `Vidya is calling +91 ${phone} right now! Pick up and ask your doubt.`
        );
      } else {
        throw new Error(data.detail || "Something went wrong. Please try again.");
      }
    } catch (err: unknown) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  const isDisabled = status === "loading" || status === "success";

  return (
    <div className={styles.card}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            type="text"
            className={styles.input}
            placeholder="Rahul Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isDisabled}
            autoComplete="name"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="phone">
            Mobile number
          </label>
          <div className={styles.phoneRow}>
            <div className={styles.prefix}>
              <IndianFlag />
              <span className={styles.prefixText}>+91</span>
            </div>
            <input
              id="phone"
              type="tel"
              className={styles.phoneInput}
              placeholder="98765 43210"
              value={phone}
              onChange={handlePhoneChange}
              inputMode="numeric"
              maxLength={10}
              disabled={isDisabled}
              autoComplete="tel-national"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className={`${styles.button} ${status === "success" ? styles.buttonSuccess : ""}`}
          disabled={isDisabled}
        >
          {status === "loading" && (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              Connecting...
            </>
          )}
          {status === "success" && (
            <>
              <CheckIcon />
              Call placed!
            </>
          )}
          {(status === "idle" || status === "error") && (
            <>
              <PhoneIcon />
              Call me now
            </>
          )}
        </button>

        {status !== "idle" && (
          <div
            className={`${styles.statusBox} ${
              status === "loading"
                ? styles.statusLoading
                : status === "success"
                ? styles.statusSuccess
                : styles.statusError
            }`}
          >
            <span className={styles.statusEmoji} aria-hidden="true">
              {status === "loading" ? "🔄" : status === "success" ? "✅" : "❌"}
            </span>
            <span>
              {status === "loading"
                ? "Placing your call…"
                : message}
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
