import { useEffect, useState } from "react";
import {
  verifyPasswordResetCode,
  confirmPasswordReset,
} from "firebase/auth";

import { auth } from "../firebase";

function ResetPassword() {
  const [oobCode] = useState(
    () => new URLSearchParams(window.location.search).get("oobCode")
  );

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState("checking");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function verifyCode() {
      if (!oobCode) {
        setStatus("error");
        setMessage("Password reset code is missing.");
        return;
      }

      try {
        const verifiedEmail = await verifyPasswordResetCode(
          auth,
          oobCode
        );

        if (!cancelled) {
          setEmail(verifiedEmail);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
          setMessage(
            "This password reset link is invalid or has expired. Please request a new link."
          );
        }
      }
    }

    verifyCode();

    return () => {
      cancelled = true;
    };
  }, [oobCode]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (newPassword.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      await confirmPasswordReset(
        auth,
        oobCode,
        newPassword
      );

      setStatus("success");
      setMessage("Your password has been updated successfully!");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Password update error:", error);

      if (error.code === "auth/weak-password") {
        setMessage("Please choose a stronger password.");
      } else if (
        error.code === "auth/expired-action-code" ||
        error.code === "auth/invalid-action-code"
      ) {
        setMessage("This reset link has expired or is invalid. Request a new one.");
      } else {
        setMessage(error.message || "Unable to update password.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">L</div>
          <h1>Locator</h1>
          <p>Reset your account password</p>
        </div>

        {status === "checking" && (
          <p>Verifying your password reset link...</p>
        )}

        {status === "error" && (
          <>
            <h2>Reset Link Error</h2>
            <p>{message}</p>
            <a href="/Location-tracker-system/">
              Return to Login
            </a>
          </>
        )}

        {status === "ready" && (
          <>
            <h2>Create New Password</h2>
            <p>Reset password for: {email}</p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="newPassword">
                New Password
              </label>

              <input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(event) =>
                  setNewPassword(event.target.value)
                }
                placeholder="Enter new password"
                minLength={6}
                required
              />

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                placeholder="Confirm new password"
                minLength={6}
                required
              />

              {message && <p>{message}</p>}

              <button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Updating..." : "Reset Password"}
              </button>
            </form>
          </>
        )}

        {status === "success" && (
          <>
            <h2>Password Updated!</h2>
            <p>{message}</p>
            <a href="/Location-tracker-system/">
              Return to Login
            </a>
          </>
        )}
      </section>
    </main>
  );
}

export default ResetPassword;