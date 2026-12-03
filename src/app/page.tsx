"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { onAuthStateChanged, signOut, User } from "firebase/auth";

import { auth } from "@/lib/firebase";

export default function HomePage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (!currentUser) {
        router.replace("/login");
      }
    });

    return () => unsubscribe();
  }, [router]);

  async function handleLogout() {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  if (loading) {
    return (
      <main className="page">
        <h2>Checking authentication...</h2>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="page">
      <section className="login-card">
        <div className="brand-mark">HOME</div>

        <h1>Welcome to Homepage!</h1>

        <p className="description">
          You have successfully logged in using Firebase.
        </p>

        <div className="logged-in">
          <div className="check">✓</div>

          <h2>Login Successful</h2>

          <p>Your registered phone number:</p>

          <strong>{user.phoneNumber}</strong>
        </div>

        <button className="button" onClick={handleLogout}>
          Logout
        </button>


        This are page of otps
      </section>
    </main>
  );
}
