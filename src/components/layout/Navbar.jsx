
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

import { NAV_LINKS } from "@/data/navigation";
import MobileMenu from "@/components/layout/MobileMenu";
import Container from "@/components/ui/Container";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const openMenu = () => {
    setIsMenuOpen(true);
    setShowNavbar(true);
    setLastScrollY(window.scrollY);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (isMenuOpen) {
        setShowNavbar(true);
        setLastScrollY(currentScrollY);
        return;
      }

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMenuOpen]);

  return (
    <>
      <header className={`sound-navbar z-50 w-full transition-transform duration-300 ease-in-out ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}>
        <Container className="sound-navbar-container">
          <Link href="/" className="sound-navbar-brand shrink-0" aria-label="Go to Sound Fusion homepage">
            <Image
              src="/images/logo/logo-sound-fusion-entertainment.webp"
              alt="Sound Fusion Entertainment"
              width={50}
              height={50}
              priority
              className="sound-navbar-logo"
            />
          </Link>

          <nav className="sound-navbar-menu" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={item.href === "/contact" ? "sound-nav-link sound-nav-link-cta" : "sound-nav-link"}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="sound-navbar-toggle md:hidden"
          >
            <Menu size={21} aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
}

