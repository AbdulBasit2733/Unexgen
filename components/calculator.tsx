'use client'
import { useState } from 'react'
import type { Kind } from '@/lib/catalogue'
import { defaults, fields, size, estimateText } from '@/lib/sizing'
import { whatsapp } from '@/lib/contact'
import { SizingPreview } from './sizing-preview'

export function Calculator({ kind, name }: { kind: Kind; name: string }) {
  const [values, setValues] = useState(() => defaults(kind)),
    [contact, setContact] = useState(''),
    [copy, setCopy] = useState('')
  const result = size(kind, values)
  const message =
    'model' in result ? estimateText(name, kind, values, result, contact) : ''
  return (
    <section id="calculator" className="section">
      <div className="wrap">
        <p className="kicker">Project sizing</p>
        <h2>{name} calculator</h2>
        <p>
          Enter your site conditions for a preliminary engineering estimate.
        </p>
        <div className="calc">
          <div className="fields">
            {fields[kind].map((f) => (
              <label key={f.key}>
                {f.label}
                {f.unit ? ' (' + f.unit + ')' : ''}
                {f.choices ? (
                  <select
                    value={values[f.key]}
                    onChange={(e) => {
                      setValues({ ...values, [f.key]: e.target.value })
                      setCopy('')
                    }}
                  >
                    {f.choices.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="number"
                    step={f.whole ? 1 : 'any'}
                    min={f.min}
                    max={f.max}
                    value={values[f.key]}
                    onChange={(e) => {
                      setValues({ ...values, [f.key]: e.target.value })
                      setCopy('')
                    }}
                  />
                )}
              </label>
            ))}
            <label className="full">
              Contact or project details (optional)
              <textarea
                value={contact}
                maxLength={600}
                onChange={(e) => {
                  setContact(e.target.value)
                  setCopy('')
                }}
              />
            </label>
          </div>
          <div>
            {'error' in result ? (
              <p role="status">{result.error}</p>
            ) : (
              <>
                <SizingPreview model={result.model} />
                <output aria-live="polite">{result.outputs.join(' · ')}</output>
                <p className="fine">{result.assumptions}</p>
                <div className="actions">
                  <a
                    className="cta"
                    href={whatsapp(message)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Send estimate via WhatsApp ↗
                  </a>
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(message)
                        setCopy('Copied estimate.')
                      } catch {
                        setCopy('Select and copy the estimate below.')
                      }
                    }}
                  >
                    Copy estimate
                  </button>
                </div>
                <small>Press Send in WhatsApp to share this estimate.</small>
                <p role="status">{copy}</p>
                {copy.startsWith('Select') && (
                  <textarea
                    readOnly
                    aria-label="Estimate to copy"
                    value={message}
                    onFocus={(e) => e.target.select()}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
