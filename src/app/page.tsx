"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-home">
      <h1>Boardgame – Home</h1>
      <p>Bienvenue sur mon Boardgame MTG gratuit, sans ruling.</p>

      <Link href="/login" className="btn-login">
        Se connecter
      </Link>
    </main>
  );
}
