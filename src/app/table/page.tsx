"use client";
import React from "react";
// styles déjà importés globalement

export default function TablePage() {
  return (
    <main className="table">
      {/* ==== Board adverse ==== */}
      <section className="table__opponent" aria-label="Board adverse" />

      {/* ==== Mon board ==== */}
      <section className="table__player" aria-label="Mon board">
        {/* ---- Sidebar gauche ---- */}
        <aside className="table__side table__side--left" aria-label="Zone latérale gauche">
          <section className="sideZone">
            <header className="sideZone__title">Commander</header>
            <div className="sideZone__box" />
          </section>

          <section className="sideZone">
            <header className="sideZone__title">Library</header>
            <div className="sideZone__box" />
          </section>
        </aside>

        {/* ---- Zone centrale ---- */}
        <div className="table__center" aria-label="Zone centrale">
          {/* === Battlefield (3 lignes x 7 emplacements) === */}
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

          {/* === Main (moitié visible + hover zoom) === */}
          <div className="hand" aria-label="Main du joueur">
            <div className="hand__row">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={`h-${i}`} className="handSlot">
                  <div className="handCard" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---- Sidebar droite ---- */}
        <aside className="table__side table__side--right" aria-label="Zone latérale droite">
          <section className="sideZone">
            <header className="sideZone__title">Tokens</header>
            <div className="sideZone__box" />
          </section>

          <section className="sideZone">
            <header className="sideZone__title">Exile</header>
            <div className="sideZone__box" />
          </section>

          <section className="sideZone">
            <header className="sideZone__title">Cemetery</header>
            <div className="sideZone__box" />
          </section>
        </aside>
      </section>
    </main>
  );
}
