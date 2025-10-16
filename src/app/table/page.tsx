"use client";
import React from "react";
// (tu gardes l'import des styles comme tu l'as fait côté global)

export default function TablePage() {
  return (
    <main className="table">
      {/* Board adverse */}
      <section className="table__opponent" aria-label="Board adverse" />

      {/* Mon board */}
      <section className="table__player" aria-label="Mon board">
        <aside className="table__side table__side--left" aria-label="Zone latérale gauche" />

        {/* ====== ZONE CENTRALE ====== */}
        <div className="table__center" aria-label="Zone centrale">
          <div className="bf">
            <div className="bf__row">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={`row1-${i}`} className="slot" />
              ))}
            </div>
            <div className="bf__row">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={`row2-${i}`} className="slot" />
              ))}
            </div>
            <div className="bf__row">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={`row3-${i}`} className="slot" />
              ))}
            </div>
          </div>
        </div>
        {/* ====== /ZONE CENTRALE ====== */}

        <aside className="table__side table__side--right" aria-label="Zone latérale droite" />
      </section>
    </main>
  );
}
