"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { useSelectedArea } from "@/lib/area-store";
import { cartOrderLink, cartTotal, entriesOf, linePrice, optionsText } from "@/lib/cart-message";
import {
  clearCart,
  restoreCart,
  setLineQty,
  setOrderDetails,
  useCart,
  useOrderDetails,
  type Delivery,
  type Line,
  type Mode,
} from "@/lib/cart-store";
import { areaQuestionLink } from "@/lib/whatsapp";
import { findArea } from "@/lib/delivery";
import { fullName } from "@/lib/menu";
import { closePanel, useMenuUI } from "@/lib/menu-ui";
import { formatFcfa } from "@/lib/utils";
import { AreaCombobox } from "../area-combobox";
import { CloseIcon, WhatsAppIcon } from "../icons";
import { Sheet } from "./sheet";

const MODES: { id: Exclude<Mode, "">; label: string }[] = [
  { id: "sur-place", label: "Sur place" },
  { id: "emporter", label: "À emporter" },
  { id: "livraison", label: "Livraison" },
];

const DELIVERY: { id: Delivery; label: string }[] = [
  { id: "standard", label: "Standard" },
  { id: "premium", label: "Premium" },
];

const ERR = "mt-2 text-[0.875rem] font-semibold text-[#B3411A]";

/**
 * The order panel: a side panel from 768px, a full-height sheet on phones,
 * the send button always in view. The dishes with steppers, « Vider la
 * commande » (with « Annuler »), how to get it (required): Sur place (arrival
 * time, people), À emporter (pick-up time), Livraison (« Votre quartier »
 * required, the zone fee, or « frais à confirmer »), the précisions, the
 * indicative total « à partir de », then one WhatsApp message.
 */
export function OrderPanel() {
  const { panel } = useMenuUI();
  const lines = useCart();
  const details = useOrderDetails();
  const homeArea = useSelectedArea();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [tried, setTried] = useState(false);
  const [undo, setUndo] = useState<ReturnType<typeof clearCart> | null>(null);

  const entries = entriesOf(lines);
  const { amount, count } = cartTotal(entries);
  const mode = details.mode;
  const quartier = details.quartier.trim();
  const area = mode === "livraison" ? findArea(quartier) : undefined;
  const rate = area?.zone[details.livraison];
  const missingMode = !mode;
  const missingArea = mode === "livraison" && !quartier;
  const modeIndex = MODES.findIndex((m) => m.id === mode);

  // Opening on delivery with no neighbourhood typed: the one checked on the homepage.
  useEffect(() => {
    if (panel && mode === "livraison" && !details.quartier && homeArea) setOrderDetails({ quartier: homeArea.name });
  }, [panel, mode, details.quartier, homeArea]);

  const close = () => {
    closePanel();
    setTried(false);
    setUndo(null);
  };

  function send(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!missingMode && !missingArea) return;
    e.preventDefault();
    setTried(true);
    if (missingMode) document.getElementById(`${id}-mode-${MODES[0].id}`)?.focus();
    else inputRef.current?.focus();
  }

  return (
    <Sheet open={panel} onClose={close} labelledBy="order-title" variant="panel">
      <div className="msheet__box">
        <header className="msheet__head">
          <div className="flex min-w-0 items-baseline gap-3">
            <h2 id="order-title" className="msheet__title">
              Votre commande
            </h2>
            {count > 0 && (
              <span className="mono text-muted">
                {count} {count > 1 ? "plats" : "plat"}
              </span>
            )}
          </div>
          <button type="button" onClick={close} className="msheet__close" aria-label="Fermer la commande">
            <CloseIcon size={22} />
          </button>
        </header>

        {count === 0 ? (
          <div className="msheet__body mpanel__empty">
            <p className="text-[1.25rem] font-semibold tracking-[-0.02em]">{undo ? "Commande vidée." : "Votre commande est vide."}</p>
            <p className="mt-2 text-muted">Ajoutez un plat avec « + », il apparaît ici.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {undo && (
                <button
                  type="button"
                  className="pill pill-dark"
                  onClick={() => {
                    restoreCart(undo);
                    setUndo(null);
                  }}
                >
                  Annuler
                </button>
              )}
              <button type="button" className="pill pill-ghost" onClick={close}>
                Retour à la carte
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="msheet__body">
              <ul className="mpanel__lines">
                {entries.map(({ line, dish }) => (
                  <PanelLine key={line.key} line={line} name={fullName(dish)} choices={optionsText(dish, line.options)} price={linePrice({ line, dish })} />
                ))}
              </ul>
              <button
                type="button"
                className="mpanel__clear"
                onClick={() => {
                  setUndo(clearCart());
                  setTried(false);
                }}
              >
                Vider la commande
              </button>

              <fieldset className="cgroup">
                <legend className="cgroup__label" id={`${id}-mode`}>
                  Comment ?
                </legend>
                <div
                  role="radiogroup"
                  aria-labelledby={`${id}-mode`}
                  aria-invalid={(tried && missingMode) || undefined}
                  aria-describedby={tried && missingMode ? `${id}-mode-err` : undefined}
                  className="seg mt-2"
                  data-empty={missingMode || undefined}
                  style={{ "--seg-i": Math.max(0, modeIndex), "--seg-n": MODES.length } as CSSProperties}
                >
                  <span className="seg__thumb" aria-hidden />
                  {MODES.map((m, i) => (
                    <button
                      key={m.id}
                      id={`${id}-mode-${m.id}`}
                      type="button"
                      role="radio"
                      aria-checked={mode === m.id}
                      tabIndex={mode === m.id || (missingMode && i === 0) ? 0 : -1}
                      onClick={() => setOrderDetails({ mode: m.id })}
                      onKeyDown={(e) => {
                        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                        e.preventDefault();
                        const next = (i + (e.key === "ArrowRight" ? 1 : MODES.length - 1)) % MODES.length;
                        setOrderDetails({ mode: MODES[next].id });
                        document.getElementById(`${id}-mode-${MODES[next].id}`)?.focus();
                      }}
                      className="seg__btn"
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                {tried && missingMode && (
                  <p id={`${id}-mode-err`} className={ERR}>
                    Choisissez : sur place, à emporter ou livraison.
                  </p>
                )}
              </fieldset>

              {mode === "sur-place" && (
                <div key="sur-place" className="panel-in mpanel__fields mpanel__fields--two">
                  <TimeField id={`${id}-heure`} label="Heure d'arrivée" />
                  <div>
                    <p className="field-label" id={`${id}-pers`}>
                      Personnes <span className="cgroup__opt">Facultatif</span>
                    </p>
                    <div className="stepper mt-2" role="group" aria-labelledby={`${id}-pers`}>
                      <button
                        type="button"
                        onClick={() => setOrderDetails({ personnes: Math.max(0, details.personnes - 1) })}
                        disabled={details.personnes <= 0}
                        aria-label="Une personne de moins"
                      >
                        −
                      </button>
                      <output aria-live="polite" key={details.personnes} className="roll">
                        {details.personnes || "–"}
                      </output>
                      <button
                        type="button"
                        onClick={() => setOrderDetails({ personnes: Math.min(40, details.personnes + 1) })}
                        aria-label="Une personne de plus"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {mode === "emporter" && (
                <div key="emporter" className="panel-in mpanel__fields">
                  <TimeField id={`${id}-heure`} label="Heure de passage" />
                  <p className="text-[0.875rem] text-muted">À récupérer au restaurant, à Calavi Tankpè.</p>
                </div>
              )}

              {mode === "livraison" && (
                <div key="livraison" className="panel-in mpanel__fields">
                  <div>
                    <label htmlFor={`${id}-quartier`} className="field-label">
                      Votre quartier
                    </label>
                    <AreaCombobox
                      id={`${id}-quartier`}
                      inputRef={inputRef}
                      value={details.quartier}
                      onValueChange={(value) => setOrderDetails({ quartier: value })}
                      selected={area?.name}
                      onPick={(picked) => setOrderDetails({ quartier: picked.name })}
                      required
                      invalid={tried && missingArea}
                      describedBy={tried && missingArea ? `${id}-quartier-err` : undefined}
                      inline
                      empty={(typed) => (
                        <div className="px-4 py-3">
                          <p className="text-small text-muted">« {typed} » n&apos;est pas dans la liste des zones : frais à confirmer.</p>
                          <a
                            href={areaQuestionLink(typed)}
                            target="_blank"
                            rel="noopener"
                            onMouseDown={(e) => e.preventDefault()}
                            className="tlink text-anthracite"
                          >
                            <span className="tlink__label">Demander sur WhatsApp</span>
                          </a>
                        </div>
                      )}
                      hint={
                        area ? (
                          <p className="mt-2 text-[0.875rem] text-muted">
                            <span className="mono mr-2 rounded-full bg-anthracite px-2.5 py-1 text-white">Zone {area.zone.zone}</span>
                            {area.zone.note}
                          </p>
                        ) : quartier ? (
                          <p className="mt-2 text-[0.875rem] text-muted">Quartier non listé : frais de livraison à confirmer sur WhatsApp.</p>
                        ) : null
                      }
                      className="mt-2"
                    />
                    {tried && missingArea && (
                      <p id={`${id}-quartier-err`} className={ERR}>
                        Indiquez votre quartier pour la livraison.
                      </p>
                    )}
                  </div>

                  {area && (
                    <div>
                      <p className="field-label" id={`${id}-liv`}>
                        Livraison
                      </p>
                      <div
                        role="radiogroup"
                        aria-labelledby={`${id}-liv`}
                        className="seg mt-2"
                        style={{ "--seg-i": details.livraison === "premium" ? 1 : 0, "--seg-n": 2 } as CSSProperties}
                      >
                        <span className="seg__thumb" aria-hidden />
                        {DELIVERY.map((d, i) => (
                          <button
                            key={d.id}
                            type="button"
                            role="radio"
                            aria-checked={details.livraison === d.id}
                            tabIndex={details.livraison === d.id ? 0 : -1}
                            onClick={() => setOrderDetails({ livraison: d.id })}
                            onKeyDown={(e) => {
                              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                              e.preventDefault();
                              const next = DELIVERY[(i + 1) % 2];
                              setOrderDetails({ livraison: next.id });
                              (e.currentTarget.parentElement?.querySelectorAll("button")[(i + 1) % 2] as HTMLElement | undefined)?.focus();
                            }}
                            className="seg__btn"
                          >
                            {d.label} · {formatFcfa(area.zone[d.id].price)}
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 text-[0.875rem] text-muted">Livré en {area.zone[details.livraison].time}.</p>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6">
                <label htmlFor={`${id}-precisions`} className="field-label">
                  Précisions <span className="cgroup__opt">Facultatif</span>
                </label>
                <textarea
                  id={`${id}-precisions`}
                  rows={2}
                  maxLength={500}
                  placeholder="Accompagnement, sans piment, allergies…"
                  value={details.precisions}
                  onChange={(e) => setOrderDetails({ precisions: e.target.value })}
                  className="field field--area mt-2"
                />
              </div>
            </div>

            <footer className="msheet__foot">
              <dl className="mpanel__total">
                {mode === "livraison" && (
                  <div className="mpanel__sub">
                    <dt>Plats {formatFcfa(amount)}, livraison</dt>
                    <dd>{rate ? formatFcfa(rate.price) : "à confirmer"}</dd>
                  </div>
                )}
                <div className="mpanel__sum">
                  <dt>Total indicatif</dt>
                  <dd>
                    <span className="price-from">à partir de</span> <span key={amount + (rate?.price ?? 0)} className="roll">{formatFcfa(amount + (rate?.price ?? 0))}</span>
                  </dd>
                </div>
              </dl>
              <a
                href={cartOrderLink(entries, details, area)}
                target="_blank"
                rel="noopener"
                onClick={send}
                className="pill pill-primary pill--icon-left msheet__cta"
              >
                <WhatsAppIcon size={20} />
                Envoyer sur WhatsApp
              </a>
              <p className="msheet__note">Chez Chiro vous confirme le total sur WhatsApp.</p>
            </footer>
          </>
        )}
      </div>
    </Sheet>
  );
}

function PanelLine({ line, name, choices, price }: { line: Line; name: string; choices: string; price: string }) {
  return (
    <li className="mpanel__line">
      <div className="min-w-0 flex-1">
        <p className="mpanel__name">{name}</p>
        {choices && <p className="mpanel__choices">{choices.charAt(0).toUpperCase() + choices.slice(1)}</p>}
        <p className="mpanel__price">{price}</p>
      </div>
      <div className="stepper stepper--sm" role="group" aria-label={`Quantité : ${name}`}>
        <button type="button" onClick={() => setLineQty(line.key, line.qty - 1)} aria-label={line.qty > 1 ? `Un ${name} de moins` : `Retirer ${name}`}>
          −
        </button>
        <output aria-live="polite" key={line.qty} className="roll">
          {line.qty}
        </output>
        <button type="button" onClick={() => setLineQty(line.key, line.qty + 1)} disabled={line.qty >= 20} aria-label={`Un ${name} de plus`}>
          +
        </button>
      </div>
    </li>
  );
}

function TimeField({ id, label }: { id: string; label: string }) {
  const details = useOrderDetails();
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} <span className="cgroup__opt">Facultatif</span>
      </label>
      <input
        id={id}
        type="time"
        step={900}
        value={details.heure}
        onChange={(e) => setOrderDetails({ heure: e.target.value })}
        className="field mt-2"
      />
    </div>
  );
}
