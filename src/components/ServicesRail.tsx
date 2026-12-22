"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { services } from "@/content/site";
import { ArrowIcon } from "./ArrowIcon";

const scrollLinked = "(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
const last = services.length - 1;
const clamp = (value: number, maximum: number) => Math.max(0, Math.min(value, maximum));

export function ServicesRail() {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stops = useRef<number[]>([]);
  const distance = useRef(0);
  const run = useRef(0);
  const [active, setActive] = useState(0);
  const railId = useId();

  useEffect(() => {
    const region = section.current!;
    const frame = sticky.current!;
    const windowed = viewport.current!;
    const strip = track.current!;
    const media = matchMedia(scrollLinked);
    let frameRequest = 0;
    let stickyTop = 0;
    let previousOffset = -1;
    let previousIndex = -1;

    function update() {
      frameRequest = 0;
      const progress = run.current ? clamp((stickyTop - region.getBoundingClientRect().top) / run.current, 1) : 0;
      const offset = run.current ? progress * distance.current : windowed.scrollLeft;
      if (previousOffset === offset) return;
      previousOffset = offset;
      const nearest = stops.current.reduce((index, stop, current) =>
        Math.abs(stop - offset) < Math.abs(stops.current[index] - offset) ? current : index, 0);
      // Map desktop scroll to the same aligned stops as touch and keyboard navigation.
      const aligned = run.current ? stops.current[nearest] : offset;
      strip.style.setProperty("--rail-x", `${-aligned}px`);
      region.style.setProperty("--rail-progress", distance.current ? String(aligned / distance.current) : "0");
      if (nearest !== previousIndex) setActive(nearest);
      previousIndex = nearest;
    }

    function schedule() {
      if (!frameRequest) frameRequest = requestAnimationFrame(update);
    }

    function measure() {
      region.dataset.linked = String(media.matches);
      stickyTop = Number.parseFloat(getComputedStyle(frame).top) || 0;
      previousOffset = -1;
      distance.current = Math.max(0, strip.scrollWidth - windowed.clientWidth);
      stops.current = Array.from(strip.children, (item) =>
        clamp((item as HTMLElement).offsetLeft, distance.current));
      run.current = media.matches ? Math.round(distance.current * .44) : 0;
      region.style.setProperty("--rail-run", `${run.current}px`);
      if (media.matches) windowed.scrollLeft = 0;
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(windowed);
    media.addEventListener("change", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    windowed.addEventListener("scroll", schedule, { passive: true });
    measure();

    return () => {
      cancelAnimationFrame(frameRequest);
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      windowed.removeEventListener("scroll", schedule);
    };
  }, []);

  function goTo(index: number) {
    const offset = stops.current[clamp(index, last)];
    if (offset === undefined) return;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

    if (run.current && distance.current && section.current && sticky.current) {
      const top = Number.parseFloat(getComputedStyle(sticky.current).top) || 0;
      window.scrollTo({
        top: window.scrollY + section.current.getBoundingClientRect().top - top + offset / distance.current * run.current,
        behavior: "instant",
      });
    } else {
      viewport.current?.scrollTo({ left: offset, behavior });
    }
  }

  function handleRailKey(event: KeyboardEvent<HTMLDivElement>) {
    const destinations: Record<string, number> = {
      ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last,
    };
    const index = destinations[event.key];
    if (typeof index !== "number") return;
    event.preventDefault();
    goTo(index);
  }

  return (
    <section ref={section} id="servicos" className="services" aria-labelledby="services-title">
      <div ref={sticky} className="services-sticky">
        <div className="shell services-heading">
          <h2 id="services-title">O que faz o evento acontecer<span>.</span></h2>
          <p>Serviços do portfólio histórico. Oferta atual em confirmação.</p>
        </div>
        <div className="shell">
          <div ref={viewport} id={railId} className="services-window" tabIndex={0}
            role="group" aria-label="Faixa de serviços" onKeyDown={handleRailKey}>
            <div ref={track} className="services-track">
              {services.map((service, index) => (
                <article className="service" data-active={active === index} key={service.id}>
                  <div className="service-image">
                    <Image src={service.photo.src} alt={service.photo.alt} fill
                      sizes="(max-width: 600px) 85vw, (max-width: 900px) 65vw, 75vw"
                      style={{ objectPosition: service.photo.position }} />
                    {service.photo.illustrative && <small className="service-credit">Imagem ilustrativa</small>}
                  </div>
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="service-controls" role="group" aria-label="Controles dos serviços">
            <span className="service-count" aria-live="polite" aria-atomic="true">
              {String(active + 1).padStart(2, "0")} <span>/ {String(services.length).padStart(2, "0")}</span>
            </span>
            <div className="service-progress" aria-hidden="true"><span /></div>
            <div className="service-buttons">
              <button type="button" aria-label="Serviço anterior" aria-controls={railId}
                aria-disabled={active === 0} onClick={() => { if (active > 0) goTo(active - 1); }}><ArrowIcon direction="left" /></button>
              <button type="button" aria-label="Próximo serviço" aria-controls={railId}
                aria-disabled={active === last} onClick={() => { if (active < last) goTo(active + 1); }}><ArrowIcon direction="right" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
