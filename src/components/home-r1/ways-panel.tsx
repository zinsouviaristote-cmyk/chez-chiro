"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { setSelectedArea } from "@/lib/area-store";
import { areaLabel, type Area } from "@/lib/delivery";
import { DELIVERY_ZONES, type DeliveryZone } from "@/lib/site";
import { cn, formatFcfa } from "@/lib/utils";
import { areaQuestionLink, deliveryLink, reservationLink, takeawayLink } from "@/lib/whatsapp";
import { AreaCombobox } from "../area-combobox";
import { WhatsAppIcon } from "../icons";
import { Arrow } from "./band";

const TABS = [
  { id: "sur-place", label: "Sur place" },
  { id: "a-emporter", label: "À emporter" },
  { id: "livraison", label: "Livraison" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const SPACES = ["Peu importe", "Rez-de-chaussée", "Étage", "Rooftop"];

function todayIso() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function WaIcon() {
  return <WhatsAppIcon size={20} />;
}

/**
 * Circle-style white panel: a pill segmented control (Sur place · À emporter ·
 * Livraison) over three panels. Sur place is a booking request that opens one
 * prefilled WhatsApp message; the team confirms. Livraison reuses the
 * neighbourhood search and the zone fees.
 */
export function WaysPanel() {
  const [tab, setTab] = useState<Tab>("sur-place");
  const tabsId = useId();

  // /#livraison or /#a-emporter opens that tab.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (h === "livraison" || h === "a-emporter") setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const index = TABS.findIndex((t) => t.id === tab);

  return (
    <div className="ways-panel">
      <div
        role="tablist"
        aria-label="Comment profiter de Chez Chiro"
        className="seg"
        style={{ "--seg-i": index, "--seg-n": TABS.length } as React.CSSProperties}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const next = (index + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
          setTab(TABS[next].id);
          document.getElementById(`${tabsId}-${TABS[next].id}`)?.focus();
        }}
      >
        <span className="seg__thumb" aria-hidden />
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`${tabsId}-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`${tabsId}-${t.id}-panel`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            className="seg__btn"
          >
            {t.label}
          </button>
        ))}
      </div>

      {TABS.map((t) => (
        <div
          key={t.id}
          id={`${tabsId}-${t.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-${t.id}`}
          hidden={tab !== t.id}
          className="panel-in mt-6"
        >
          {/* Booking stays mounted (it is the default and keeps what was
              typed); the two others mount when their tab opens, which keeps
              the zone list out of the first hydration. */}
          {t.id === "sur-place" && <Booking />}
          {t.id === "a-emporter" && tab === t.id && <Takeaway />}
          {t.id === "livraison" && tab === t.id && <Delivery />}
        </div>
      ))}
    </div>
  );
}

function Booking() {
  const id = useId();
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState(2);
  const [space, setSpace] = useState(SPACES[0]);
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  // Today as the earliest date, set after hydration (the server has no "today").
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayIso();
  }, []);

  const missing = { name: !name.trim(), date: !date, time: !time };
  const invalid = missing.name || missing.date || missing.time;

  function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    if (invalid) {
      const first = missing.name ? "name" : missing.date ? "date" : "time";
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    window.open(reservationLink({ name, date, time, people, space, note }), "_blank", "noopener");
  }

  const err = (k: keyof typeof missing) => tried && missing[k];

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Votre nom" htmlFor={`${id}-name`} error={err("name") ? "Indiquez votre nom." : undefined} className="sm:col-span-2">
          <input
            id={`${id}-name`}
            className="field"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={err("name") || undefined}
            aria-describedby={err("name") ? `${id}-name-err` : undefined}
          />
        </Field>
        <Field label="Date" htmlFor={`${id}-date`} error={err("date") ? "Choisissez une date." : undefined}>
          <input
            id={`${id}-date`}
            type="date"
            className="field"
            ref={dateRef}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={err("date") || undefined}
            aria-describedby={err("date") ? `${id}-date-err` : undefined}
          />
        </Field>
        <Field label="Heure" htmlFor={`${id}-time`} error={err("time") ? "Choisissez une heure." : undefined}>
          <input
            id={`${id}-time`}
            type="time"
            step={900}
            className="field"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-invalid={err("time") || undefined}
            aria-describedby={err("time") ? `${id}-time-err` : `${id}-time-hint`}
          />
        </Field>
      </div>
      <p id={`${id}-time-hint`} className="-mt-3 text-[0.8125rem] text-muted">
        Ouvert tous les jours de 8h à 2h, jusqu&apos;à 5h le week-end.
      </p>

      <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-8">
        <div>
          <p className="field-label" id={`${id}-people`}>
            Personnes
          </p>
          <div className="stepper mt-2" role="group" aria-labelledby={`${id}-people`}>
            <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))} disabled={people <= 1} aria-label="Une personne de moins">
              −
            </button>
            <output aria-live="polite">{people}</output>
            <button type="button" onClick={() => setPeople((p) => Math.min(40, p + 1))} aria-label="Une personne de plus">
              +
            </button>
          </div>
        </div>
        {/* A radio group of buttons, not native radios: a server-rendered
            `checked` radio held the first frame back by about a second in
            Lighthouse (R1 lab bisection). Same look as the zone chips. */}
        <fieldset>
          <legend id={`${id}-space`} className="field-label">
            Espace
          </legend>
          <div role="radiogroup" aria-labelledby={`${id}-space`} className="mt-2 flex flex-wrap gap-2">
            {SPACES.map((s, i) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={space === s}
                tabIndex={space === s ? 0 : -1}
                onClick={() => setSpace(s)}
                onKeyDown={(e) => {
                  const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                  if (!step) return;
                  e.preventDefault();
                  const next = (i + step + SPACES.length) % SPACES.length;
                  setSpace(SPACES[next]);
                  const buttons = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button");
                  buttons?.[next]?.focus();
                }}
                className="chip chip--btn"
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <Field label="Précisions (facultatif)" htmlFor={`${id}-note`}>
        <textarea
          id={`${id}-note`}
          rows={2}
          className="field field--area"
          placeholder="Anniversaire, chaise pour bébé, groupe…"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </Field>

      <div className="grid gap-3 border-t border-line pt-5">
        <button type="submit" className="pill pill-primary pill--icon-left w-full sm:w-auto sm:justify-self-start">
          <WaIcon />
          Envoyer la demande
        </button>
        <p className="text-[0.875rem] text-muted">
          Votre demande part sur WhatsApp. L&apos;équipe vous répond pour confirmer la table.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${htmlFor}-err`} className="mt-1.5 text-[0.8125rem] font-semibold text-[#B3411A]">
          {error}
        </p>
      )}
    </div>
  );
}

function Takeaway() {
  return (
    <div className="grid gap-6">
      <ol className="ways-steps">
        <li>
          <span className="mono">01</span>
          <span>Choisissez vos plats sur la carte, ou dites-les nous directement.</span>
        </li>
        <li>
          <span className="mono">02</span>
          <span>Envoyez la commande sur WhatsApp, avec l&apos;heure de passage.</span>
        </li>
        <li>
          <span className="mono">03</span>
          <span>Récupérez-la au restaurant, à Calavi Tankpè.</span>
        </li>
      </ol>
      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:flex-wrap">
        <a href={takeawayLink()} target="_blank" rel="noopener" className="pill pill-primary pill--icon-left">
          <WaIcon />
          Commander à emporter
        </a>
        <Link href="/menu" className="pill pill-ghost">
          Composer sur la carte
        </Link>
      </div>
    </div>
  );
}

type Selection = { zone: DeliveryZone; area?: Area };

function Delivery() {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState<Selection>({ zone: DELIVERY_ZONES[0] });
  const { zone, area } = selection;
  const detail = area ? zone.note : (zone.note ?? zone.areas.join(", "));

  function pick(a: Area) {
    setSelection({ zone: a.zone, area: a });
    setQuery(a.name);
    setSelectedArea(a);
  }
  function browse(z: DeliveryZone) {
    setSelection({ zone: z });
    setQuery("");
    setSelectedArea(undefined);
  }

  return (
    <div className="grid gap-5">
      <div>
        <label htmlFor={`${id}-q`} className="field-label">
          Votre quartier
        </label>
        <AreaCombobox
          id={`${id}-q`}
          inputRef={inputRef}
          value={query}
          onValueChange={setQuery}
          selected={area?.name}
          onPick={pick}
          empty={(typed) => (
            <div className="px-4 py-3">
              <p className="text-small text-muted">« {typed} » n&apos;est pas dans la liste des zones.</p>
              <a
                href={areaQuestionLink(typed)}
                target="_blank"
                rel="noopener"
                onMouseDown={(e) => e.preventDefault()}
                className="tlink mt-1 text-anthracite"
              >
                <span className="tlink__label">Quartier non listé ? Demandez sur WhatsApp</span>
              </a>
            </div>
          )}
          className="mt-2"
        />
      </div>

      <div>
        <p className="field-label" id={`${id}-zones`}>
          Ou parcourez les zones
        </p>
        <div role="group" aria-labelledby={`${id}-zones`} className="mt-2 flex flex-wrap gap-2">
          {DELIVERY_ZONES.map((d) => (
            <button
              key={d.zone}
              type="button"
              aria-pressed={d.zone === zone.zone}
              onClick={() => browse(d)}
              className="chip chip--btn"
            >
              Zone {d.zone}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="rounded-2xl bg-mist p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[1.25rem] font-semibold tracking-[-0.02em]">{area ? area.name : `Zone ${zone.zone}`}</p>
            {detail && <p className="mt-1 text-small text-muted">{detail}</p>}
          </div>
          {area && <span className="mono shrink-0 rounded-full bg-anthracite px-2.5 py-1 text-white">Zone {zone.zone}</span>}
        </div>
        <dl className="mt-4 grid grid-cols-2 border-t border-line pt-4">
          {(
            [
              ["Standard", zone.standard],
              ["Premium", zone.premium],
            ] as const
          ).map(([label, rate], i) => (
            <div key={label} className={cn(i === 0 ? "border-r border-line pr-4" : "pl-4")}>
              <dt className="mono text-muted">{label}</dt>
              <dd className="mt-1 text-[1.25rem] font-semibold leading-tight tabular-nums">{formatFcfa(rate.price)}</dd>
              <dd className="mt-0.5 text-small text-muted">{rate.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:flex-wrap sm:items-center">
        <a href={deliveryLink(area ? areaLabel(area) : undefined)} target="_blank" rel="noopener" className="pill pill-primary pill--icon-left">
          <WaIcon />
          Commander en livraison
        </a>
        <a href={areaQuestionLink()} target="_blank" rel="noopener" className="tlink text-anthracite">
          <span className="tlink__label">Quartier non listé ?</span>
          <span className="tlink__arrow">
            <Arrow />
          </span>
        </a>
      </div>
    </div>
  );
}
