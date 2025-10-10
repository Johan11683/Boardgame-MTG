"use client";
import Link from "next/link";
import { useEffect } from "react";

// (Optionnel) mini garde d'auth : si pas de token -> /login
function useRequireAuth() {
  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) window.location.href = "/login";
  }, []);
}

export default function GamesPage() {
  useRequireAuth();

  // TODO: plus tard -> fetch des parties de l'utilisateur
  // const games = await api<Game[]>("/api/games", { auth: true });

  return (
    <main className="container" style={{ paddingBlock: 24 }}>
      <h2>Mes parties</h2>

      <section style={{ marginTop: 16 }}>
        <h3 style={{ marginBottom: 8 }}>Parties existantes</h3>
        <p style={{ color: "var(--muted, #8b949e)" }}>
          Aucune partie pour l’instant.
        </p>
      </section>

      <div style={{ marginTop: 20 }}>
        <Link href="/decks" className="btn is-primary">
          Lancer une nouvelle partie
        </Link>
      </div>
    </main>
  );
}
