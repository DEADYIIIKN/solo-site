"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

export function ServiceHeader({ formId, light = false }: { formId: string; light?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  return (
    <header className={`service-container service-nav${light ? " service-nav-light" : ""}`}>
      <Link aria-label="SOLO — на главную" className="service-logo" href="/">
        <Image
          alt="SOLO"
          height={24}
          src={light ? "/assets/figma/7893-navbar-1440/logo.svg" : "/assets/figma/9656-first-screen-1440/logo.svg"}
          unoptimized
          width={136}
        />
      </Link>
      <nav aria-label="Основная навигация" className={menuOpen ? "is-open" : undefined} id={menuId}>
        <Link href="/#what-we-do-section">об агентстве</Link>
        <Link href="/#cases-section">кейсы</Link>
        <Link href="/#services-section">услуги</Link>
        <a href="#footer-section" onClick={() => setMenuOpen(false)}>контакты</a>
      </nav>
      <a className="service-phone" href="tel:+79689731168">+7 (968) 973-11-68</a>
      <a className="service-nav-cta" href={`#${formId}`}>связаться</a>
      <button
        aria-controls={menuId}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
        className="service-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        {menuOpen ? "×" : <span aria-hidden>⠿</span>}
      </button>
    </header>
  );
}
