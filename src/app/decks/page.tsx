"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

type Deck = { _id: string; name: string };

function useRequireAuth() {
  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) window.location.href = "/login";
  }, []);
}


export default function DecksPage() {
  useRequireAuth();
  const [decks, setDecks] = useState<Deck[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string>("");

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        const data = await api<Deck[]>("/api/decks", { auth: true });
        setDecks(data);
      } catch (e: unknown) {
        setErr(e instanceof Error ? e.message : "Erreur inconnue");
      } finally {
        setLoading(false);
      }
    };
    fetchDecks();
  }, []);

  if (loading)
    return (
      <main className="container" style={{ paddingBlock: 24 }}>
        Chargement…
      </main>
    );

  if (err)
    return (
      <main className="container" style={{ paddingBlock: 24, color: "salmon" }}>
        {err}
      </main>
    );

  return (
    <main className="container" style={{ paddingBlock: 24 }}>
      <h2>Choisir un deck</h2>

      <ul style={{ listStyle: "none", padding: 0, marginTop: 16 }}>
        {decks.map((d) => (
          <li key={d._id} style={{ marginBottom: 8 }}>
            <label style={{ cursor: "pointer" }}>
              <input
                type="radio"
                name="deck"
                value={d._id}
                checked={selected === d._id}
                onChange={() => setSelected(d._id)}
              />{" "}
              {d.name}
            </label>
          </li>
        ))}
      </ul>

      <Link
        href={selected ? `/table?deck=${selected}` : "#"}
        aria-disabled={!selected}
        onClick={(e) => {
          if (!selected) e.preventDefault();
        }}
        className="btn is-primary"
        style={{
          pointerEvents: selected ? "auto" : "none",
          opacity: selected ? 1 : 0.5,
          marginTop: 16,
          display: "inline-block",
        }}
      >
        Continuer vers la table
      </Link>
    </main>
  );
}
