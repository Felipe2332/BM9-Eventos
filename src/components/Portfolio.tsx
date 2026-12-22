"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { cases, type Visual } from "@/content/site";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./Portfolio.module.css";

type PortfolioCase = (typeof cases)[number];
function CaseImage({
  photo,
  sizes,
  decorative = false,
}: {
  photo: Visual;
  sizes: string;
  decorative?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <>
      <span className={styles.print}>
        {failed || !photo.src ? (
          <span className={styles.placeholder}>Fotografia em seleção</span>
        ) : (
          <Image
            src={photo.src}
            alt={decorative ? "" : photo.alt}
            fill
            sizes={sizes}
            loading={decorative ? "lazy" : "eager"}
            style={{ objectPosition: photo.position }}
            onError={() => setFailed(true)}
          />
        )}
      </span>
      {photo.illustrative && (
        <span className={styles.photoNote}>Imagem ilustrativa</span>
      )}
    </>
  );
}

export function Portfolio() {
  const [selected, setSelected] = useState<PortfolioCase | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchOrigin = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  const photos = selected
    ? [selected.cover, ...selected.gallery.filter((photo) => photo.src !== selected.cover.src)]
    : [];
  const currentPhoto = photos[photoIndex];

  function openCase(event: MouseEvent<HTMLButtonElement>, project: PortfolioCase) {
    triggerRef.current = event.currentTarget;
    setPhotoIndex(0);
    setSelected(project);
  }

  function closeCase() {
    setSelected(null);
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  }

  function changePhoto(direction: number) {
    setPhotoIndex((index) => (index + direction + photos.length) % photos.length);
  }

  function handleGalleryKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (photos.length < 2) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      changePhoto(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section id="portfolio" className={styles.portfolio} aria-labelledby="portfolio-title">
      <div className="shell">
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Portfólio</p>
            <h2 id="portfolio-title" className={styles.title}>
              O espetáculo,<br />em cena<span>.</span>
            </h2>
          </div>
          <p className={styles.introCopy}>Uma seleção do acervo histórico da BM9.</p>
        </div>

        <ul className={styles.projects}>
          {cases.map((project, index) => (
            <li className={styles.project} key={project.id}>
              <button
                className={styles.caseButton}
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => openCase(event, project)}
              >
                <span className={styles.cover}>
                  <CaseImage
                    photo={project.cover}
                    decorative
                    sizes={index === 1 || index === 2 ? "(max-width: 650px) 84vw, 38vw" : "(max-width: 650px) 90vw, min(82vw, 1340px)"}
                  />
                </span>
                <span className={styles.caption}>
                  <span className={styles.projectText}>
                    <span className={styles.category}>{project.category}</span>
                    <span className={styles.projectTitle}>{project.title}</span>
                  </span>
                  <span aria-hidden="true" className={styles.projectArrow}><ArrowIcon /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        className={styles.dialog}
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={closeCase}
        onKeyDown={handleGalleryKey}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && currentPhoto && (
          <div className={styles.dialogFrame}>
            <header className={styles.dialogHeader}>
              <div>
                <p className={styles.category}>{selected.category}</p>
                <h3 id={titleId}>{selected.title}</h3>
              </div>
              <p id={descriptionId} className={styles.description}>{selected.description}</p>
              <button
                className={styles.dialogButton}
                type="button"
                aria-label="Fechar case"
                onClick={() => dialogRef.current?.close()}
              >
                <span aria-hidden="true">×</span>
              </button>
            </header>

            <div className={styles.dialogImage}
              onTouchStart={(event) => {
                const touch = event.touches[0];
                touchOrigin.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
              }}
              onTouchCancel={() => { touchOrigin.current = null; }}
              onTouchEnd={(event) => {
                const origin = touchOrigin.current;
                touchOrigin.current = null;
                if (!origin || photos.length < 2) return;
                const touch = event.changedTouches[0];
                const dx = touch.clientX - origin.x;
                const dy = touch.clientY - origin.y;
                if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) changePhoto(dx < 0 ? 1 : -1);
              }}>
              <CaseImage
                key={currentPhoto.src}
                photo={currentPhoto}
                sizes="(max-width: 650px) 100vw, min(95vw, 1470px)"
              />
            </div>

            {photos.length > 1 && (
              <div className={styles.galleryControls} role="group" aria-label="Controles da galeria">
                <button
                  className={styles.dialogButton}
                  type="button"
                  aria-label="Foto anterior"
                  onClick={() => changePhoto(-1)}
                >
                  <ArrowIcon direction="left" />
                </button>
                <span className={styles.photoCount} aria-live="polite" aria-atomic="true">
                  {photoIndex + 1} / {photos.length}
                  <span className={styles.visuallyHidden}>. {currentPhoto.alt}</span>
                </span>
                <button
                  className={styles.dialogButton}
                  type="button"
                  aria-label="Próxima foto"
                  onClick={() => changePhoto(1)}
                >
                  <ArrowIcon direction="right" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
