import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "./firebase";
import "./App.css";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [studentInfo, setStudentInfo] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Restore the student's login session.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setIsLoggedIn(false);
        setStudentInfo(null);
        setIsLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", user.uid);
        const userSnapshot = await getDoc(userRef);

        if (userSnapshot.exists()) {
          setStudentInfo(userSnapshot.data());
        } else {
          setStudentInfo({
            fullName: "",
            studentId: "",
            email: user.email || "",
          });
        }

        setIsLoggedIn(true);
      } catch (error) {
        console.error("Profile loading error:", error);
        alert("Could not load your student profile.");
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSignup && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isSignup) {
        // Create a real Firebase account.
        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            formData.email.trim(),
            formData.password
          );

        const user = userCredential.user;

        // Save student information in Firestore.
        const profile = {
          fullName: formData.fullName.trim(),
          studentId: formData.studentId.trim(),
          email: user.email,
          createdAt: serverTimestamp(),
        };

        await setDoc(doc(db, "users", user.uid), profile);

        setStudentInfo({
          fullName: profile.fullName,
          studentId: profile.studentId,
          email: profile.email,
        });

        alert("Your account has been created successfully!");
      } else {
        // Login using Firebase Authentication.
        await signInWithEmailAndPassword(
          auth,
          formData.email.trim(),
          formData.password
        );
      }
    } catch (error) {
      console.error("Authentication error:", error);

      const errorMessages = {
        "auth/email-already-in-use":
          "This email already has an account. Please log in.",
        "auth/invalid-email":
          "Please enter a valid email address.",
        "auth/weak-password":
          "Your password must contain at least 6 characters.",
        "auth/invalid-credential":
          "Incorrect email or password.",
        "auth/user-not-found":
          "No account found with this email.",
        "auth/wrong-password":
          "Incorrect password.",
        "auth/network-request-failed":
          "Network error. Please check your internet connection.",
      };

      alert(
        errorMessages[error.code] ||
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleForgotPassword() {
    const email = formData.email.trim();

    if (!email) {
      alert("Please enter your email address first.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent. Please check your inbox.");
    } catch (error) {
      alert(error.message);
    }
  }

  function switchForm() {
    setIsSignup((previous) => !previous);
    setShowPassword(false);

    setFormData({
      fullName: "",
      studentId: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      setIsSignup(false);
      setFormData({
        fullName: "",
        studentId: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }  catch {
      alert("Could not log out. Please try again.");
    }
  }

  if (isLoading) {
    return <div className="auth-page">Loading your account...</div>;
  }

  if (isLoggedIn) {
    return (
      <Dashboard
        studentInfo={studentInfo || {}}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">L</div>
          <h1>Location Tracker System</h1>
          <p>Navigate your campus with confidence.</p>
        </div>

        <div className="auth-heading">
          <h2>{isSignup ? "Create Your Account" : "Welcome Back!"}</h2>
          <p>
            {isSignup
              ? "Register to access your campus navigation."
              : "Sign in to continue to your student portal."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <label htmlFor="studentId">Student ID</label>
              <input
                id="studentId"
                name="studentId"
                type="text"
                placeholder="Enter your student ID"
                value={formData.studentId}
                onChange={handleChange}
                required
              />
            </>
          )}

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          {isSignup && (
            <>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength={6}
                required
              />
            </>
          )}

          <div className="form-options">
            <label className="show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(event) =>
                  setShowPassword(event.target.checked)
                }
              />
              Show password
            </label>

            {!isSignup && (
              <button
                type="button"
                className="text-button"
                onClick={handleForgotPassword}
              >
                Forgot Password?
              </button>
            )}
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Please wait..."
              : isSignup
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            className="text-button"
            onClick={switchForm}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;