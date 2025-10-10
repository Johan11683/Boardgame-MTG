"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const [hasToken, setHasToken] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Vérifie le token au montage
  useEffect(() => {
    const token = localStorage.getItem("token");
    setHasToken(!!token);
  }, [pathname]); // se met à jour si on change de page

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!hasToken) {
      router.push("/login");
    } else {
      router.push("/games");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setHasToken(false);
    router.push("/");
  };

  return (
    <header className="site-header">
      <nav className="container nav">
        <Link href="/" className="nav__logo">
          🎴 Boardgame
        </Link>

        <div className="nav__links">
          <Link href="/" className="btn-link">
            Accueil
          </Link>

          <button onClick={handlePlayClick} className="btn-link">
            Jouer
          </button>

          {hasToken && (
            <button onClick={handleLogout} className="btn-link danger">
              Se déconnecter
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
