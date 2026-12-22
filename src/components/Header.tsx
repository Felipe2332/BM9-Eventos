"use client";

import { useEffect, useId, useRef, useState } from "react";
import { channels, navLinks } from "@/content/site";
import { Brand } from "./Brand";
import { ChannelLink } from "./ChannelLink";
import styles from "./Header.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    document.addEventListener("keydown", closeWithEscape);
    return () => document.removeEventListener("keydown", closeWithEscape);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={`shell ${styles.inner}`}>
        <a
          className={styles.homeLink}
          href="#inicio"
          onClick={() => setMenuOpen(false)}
        >
          <Brand />
        </a>

        <button
          className={styles.menuToggle}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
          ref={menuButton}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <nav
          aria-label="Navegação principal"
          className={styles.nav}
          data-open={menuOpen}
          id={menuId}
        >
          <ul className={styles.links}>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.contact}>
          <ChannelLink
            channel={channels.whatsapp}
            className={styles.channel}
            fallbackHref="#contato"
            icon={
              <svg aria-hidden="true" focusable="false" className={styles.channelIcon} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a9.85 9.85 0 0 0-8.52 14.8L2 22l5.35-1.4A9.87 9.87 0 1 0 12 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.17.83.85-3.09-.2-.32A8.21 8.21 0 1 1 12 20.1Zm4.5-6.14c-.25-.13-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.24-.73-.65-1.23-1.46-1.37-1.71-.15-.25-.02-.38.11-.5.11-.12.25-.29.37-.44.12-.14.16-.24.25-.41a.46.46 0 0 0-.02-.43c-.07-.13-.56-1.35-.77-1.85-.2-.49-.41-.43-.56-.44h-.47c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.06s.88 2.39 1 2.55c.13.17 1.73 2.64 4.19 3.7.58.25 1.04.4 1.39.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
              </svg>
            }
            onClick={() => setMenuOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}
