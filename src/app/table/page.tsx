"use client";

import { useMemo } from "react";

type Card = { id: string; label: string };
const makeCards = (n: number, label: string): Card[] =>
  Array.from({ length: n }, (_, i) => ({ id: `${label}-${i + 1}`, label }));

function ZoneFlex({
  title,
  cards,
  minCols = 3,
}: {
  title: string;
  cards: Card[];
  minCols?: number;
}) {
  const scale = useMemo(() => {
    const baseCols = Math.max(minCols, 3);
    const rows = Math.ceil(cards.length / baseCols);
    return Math.max(0.7, Math.min(1, 1 - (rows - 1) * 0.12));
  }, [cards.length, minCols]);

  type CSSVars = React.CSSProperties & { ["--scale"]?: number | string };
  const style: CSSVars = { ["--scale"]: scale };

  return (
    <section className="zone" style={style}>
      <header className="zone__title">{title}</header>
      <div className="zone__grid">
        {cards.map((c) => (
          <article key={c.id} className="card card--battlefield" title={c.label}>
            <span className="card__label">{c.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ZoneHand({ cards }: { cards: Card[] }) {
  return (
    <section className="hand">
      {cards.map((c) => (
        <article key={c.id} className="card card--hand" title={c.label}>
          <span className="card__label">{c.label}</span>
        </article>
      ))}
    </section>
  );
}

export default function TablePage() {
  // dummies pour visualiser
  const creatures = makeCards(7, "Créa");
  const perms = makeCards(6, "Perm");
  const lands = makeCards(8, "Land");
  const hand = makeCards(7, "Main");

  return (
    <main className="table-grid">
      {/* bande centrale (col 2, lignes 1-2) */}
      <div className="center-bands">
        <ZoneFlex title="Créatures" cards={creatures} />
        <ZoneFlex title="Artefacts / Enchantements / Sorts" cards={perms} />
        <ZoneFlex title="Terrains" cards={lands} />
      </div>

      {/* main (ligne 3, colonnes 1-3) */}
      <ZoneHand cards={hand} />

      {/* piles fixes à gauche (col 1) */}
      <section className="pile pile--commander">
        <header>Commandant</header>
        <div className="stack">
          <article className="card card--stack">
            <span className="card__label">Commandant</span>
          </article>
        </div>
      </section>

      <section className="pile pile--library">
        <header>Bibliothèque</header>
        <div className="stack">
          <article className="card card--stack">
            <span className="card__label">Bibliothèque</span>
          </article>
        </div>
      </section>

      {/* piles fixes à droite (col 3) */}
      <section className="pile pile--exile">
        <header>Exil</header>
        <div className="stack" />
      </section>

      <section className="pile pile--graveyard">
        <header>Cimetière</header>
        <div className="stack" />
      </section>
    </main>
  );
}
