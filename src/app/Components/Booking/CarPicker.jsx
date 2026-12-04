"use client"
/* Choose your car in four steps: make, model, year, fuel type. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { CAR_CATALOG, CAR_MAKES } from '@/app/Data/carCatalog';
import { FUEL_TYPES } from '@/app/Data/site';

const STEPS = ['make', 'model', 'year', 'fuel'];
const STEP_TITLE = { make: 'make', model: 'model', year: 'year', fuel: 'fuel type' };

const thisYear = new Date().getFullYear();
const YEARS = Array.from({ length: thisYear + 1 - 1990 + 1 }, (_, i) => thisYear + 1 - i);

const monogram = (make) =>
  make.split(/[\s-]+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

export default function CarPicker({ open, initial, onClose, onDone }) {
  const [step, setStep] = useState('make');
  const [draft, setDraft] = useState({});
  const [q, setQ] = useState('');
  const [customModel, setCustomModel] = useState('');
  const searchRef = useRef(null);

  // Every opening starts at the make, keeping what was chosen before.
  useEffect(() => {
    if (!open) return;
    setStep('make');
    setDraft(initial || {});
    setQ('');
    setCustomModel('');
  }, [open, initial]);

  useEffect(() => {
    setQ('');
    if (open && (step === 'make' || step === 'model')) {
      const t = setTimeout(() => searchRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [step, open]);

  const makes = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? CAR_MAKES.filter((m) => m.toLowerCase().includes(s)) : CAR_MAKES;
  }, [q]);

  const models = useMemo(() => {
    const list = CAR_CATALOG[draft.make] || [];
    const s = q.trim().toLowerCase();
    return s ? list.filter((m) => m.toLowerCase().includes(s)) : list;
  }, [draft.make, q]);

  const go = (patch, next) => {
    setDraft((d) => ({ ...d, ...patch }));
    setStep(next);
  };
  const back = () => {
    const i = STEPS.indexOf(step);
    if (i > 0) setStep(STEPS[i - 1]);
  };

  const chosen = [draft.make, draft.model, draft.year].filter(Boolean).join(' · ');

  return (
    <div className={`pb-drawer-wrap ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="pb-drawer-backdrop" onClick={onClose}></div>
      <aside className="pb-drawer pb-drawer-picker" role="dialog" aria-modal="true" aria-label="Choose your car">
        <div className="pb-drawer-head">
          {step !== 'make' ? (
            <button type="button" className="pb-icon-btn" onClick={back} aria-label="Back">
              <i className="bi bi-chevron-left"></i>
            </button>
          ) : <span className="pb-icon-btn pb-ghost"></span>}
          <div className="pb-drawer-title">
            <h3>Choose your <span className="cs_accent_color">{STEP_TITLE[step]}</span></h3>
            <p>{chosen || 'Step 1 of 4'}</p>
          </div>
          <button type="button" className="pb-icon-btn" onClick={onClose} aria-label="Close">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="pb-steps" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span key={s} className={i <= STEPS.indexOf(step) ? 'is-done' : ''}></span>
          ))}
        </div>

        {(step === 'make' || step === 'model') && (
          <label className="pb-search">
            <i className="bi bi-search"></i>
            <input
              ref={searchRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={step === 'make' ? 'Search makes…' : `Search ${draft.make} models…`}
              aria-label={step === 'make' ? 'Search car makes' : 'Search models'}
            />
          </label>
        )}

        <div className="pb-drawer-body">
          {step === 'make' && (
            <div className="pb-make-grid">
              {makes.map((m) => (
                <button
                  type="button" key={m}
                  className={`pb-make ${draft.make === m ? 'is-active' : ''}`}
                  onClick={() => go({ make: m, model: draft.make === m ? draft.model : '' }, 'model')}
                >
                  <span className="pb-make-badge">{monogram(m)}</span>
                  <span className="pb-make-name">{m}</span>
                </button>
              ))}
              {!makes.length && (
                <div className="pb-empty-inline">
                  No make called “{q}”.{' '}
                  <button type="button" className="pb-link" onClick={() => go({ make: q.trim(), model: '' }, 'model')}>
                    Use “{q.trim()}”
                  </button>
                </div>
              )}
            </div>
          )}

          {step === 'model' && (
            <div className="pb-list">
              {models.map((m) => (
                <button
                  type="button" key={m}
                  className={`pb-list-row ${draft.model === m ? 'is-active' : ''}`}
                  onClick={() => go({ model: m }, 'year')}
                >
                  <span>
                    <strong>{draft.make} {m}</strong>
                    <small>{draft.make}</small>
                  </span>
                  <span className="pb-radio"></span>
                </button>
              ))}
              <form
                className="pb-custom"
                onSubmit={(e) => { e.preventDefault(); if (customModel.trim()) go({ model: customModel.trim() }, 'year'); }}
              >
                <label htmlFor="pb-custom-model">Model not listed? Type it</label>
                <div className="pb-custom-row">
                  <input id="pb-custom-model" value={customModel} onChange={(e) => setCustomModel(e.target.value)} placeholder="e.g. Land Cruiser 70" />
                  <button type="submit" className="cs_btn cs_style_1" disabled={!customModel.trim()}><span>Next</span></button>
                </div>
              </form>
            </div>
          )}

          {step === 'year' && (
            <div className="pb-year-grid">
              {YEARS.map((y) => (
                <button
                  type="button" key={y}
                  className={`pb-chip ${Number(draft.year) === y ? 'is-active' : ''}`}
                  onClick={() => go({ year: y }, 'fuel')}
                >{y}</button>
              ))}
            </div>
          )}

          {step === 'fuel' && (
            <div className="pb-fuel-grid">
              {FUEL_TYPES.map((f) => (
                <button
                  type="button" key={f.key}
                  className={`pb-fuel ${draft.fuel === f.key ? 'is-active' : ''}`}
                  onClick={() => onDone({ make: draft.make, model: draft.model, year: draft.year, fuel: f.key })}
                >
                  <i className={`bi ${f.icon}`}></i>
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
