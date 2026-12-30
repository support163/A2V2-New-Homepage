import Stone from './Stone'

// Fictional demo data.
const MARKERS = [
  { name: 'HbA1c', value: '5.6', unit: '%', status: 'In range', ok: true, spark: '0,8 42,14 84,28' },
  { name: 'Fasting glucose', value: '96', unit: 'mg/dL', status: 'In range', ok: true, spark: '0,6 42,17 84,30' },
  { name: 'LDL', value: '142', unit: 'mg/dL', status: 'Above range', ok: false, spark: '0,28 42,18 84,7' },
]

export function TrackingHeroMock() {
  return (
    <Stone at="50% 35%" priority>
      <div className="fm">
        <div className="fm-h"><strong>John D.</strong><span className="fm-muted">Northside Health · last 3 results</span></div>
        {MARKERS.map((m) => (
          <div key={m.name} className="fm-marker">
            <span>{m.name} <span className={m.ok ? 'tag' : 'tag amber'}>{m.status}</span></span>
            <svg viewBox="0 0 84 36" aria-hidden="true">
              <polyline points={m.spark} fill="none" stroke={m.ok ? '#3fb68b' : '#d98a1f'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="fm-num">{m.value}<i>{m.unit}</i></span>
          </div>
        ))}
        <p className="fm-note">Example ranges</p>
      </div>
    </Stone>
  )
}

/** Scales and ranges in each marker's own unit. */
const BANDS = [
  { name: 'HbA1c', value: 5.6, unit: '%', min: 4, max: 7, low: 4, high: 5.6, range: '4.0 to 5.6' },
  { name: 'Fasting glucose', value: 96, unit: 'mg/dL', min: 55, max: 130, low: 70, high: 99, range: '70 to 99' },
  { name: 'LDL', value: 142, unit: 'mg/dL', min: 40, max: 180, low: 40, high: 100, range: 'Below 100' },
]

export function RangeMock() {
  return (
    <Stone at="0% 40%">
      <div className="fm">
        <div className="fm-h"><strong>Latest results</strong><span className="fm-muted">John D.</span></div>
        {BANDS.map((b) => {
          const pct = (n: number) => ((n - b.min) / (b.max - b.min)) * 100
          const ok = b.value <= b.high && b.value >= b.low
          return (
            <div key={b.name} style={{ borderTop: '1px solid #ececf0', padding: '14px 0' }}>
              <div className="fm-h" style={{ marginBottom: 0 }}>
                <span>{b.name} <span className={ok ? 'tag' : 'tag amber'}>{ok ? 'In range' : 'Above range'}</span></span>
                <span className="fm-num">{b.value}<i>{b.unit}</i></span>
              </div>
              <div className="fm-band" aria-hidden="true">
                {b.low > b.min && <i style={{ width: `${pct(b.low)}%` }} />}
                <i className="ok" style={{ width: `${pct(b.high) - pct(b.low)}%` }} />
                <i className="hi" style={{ flex: 1 }} />
                <b style={{ left: `${pct(b.value)}%` }} />
              </div>
              <span className="fm-muted">Range: {b.range} {b.unit}</span>
            </div>
          )
        })}
        <p className="fm-note">Example ranges</p>
      </div>
    </Stone>
  )
}

const HISTORY = [
  ['Aug 4', 112],
  ['Sep 1', 108],
  ['Oct 6', 105],
  ['Nov 3', 101],
  ['Dec 1', 96],
] as const

export function HistoryMock() {
  // Chart runs from 80 (bottom) to 120 (top).
  const x = (i: number) => 6 + i * 22
  const y = (v: number) => ((120 - v) / 40) * 100
  return (
    <Stone at="100% 45%">
      <div className="fm">
        <div className="fm-h"><strong>Fasting glucose</strong><span className="fm-muted">John D. · mg/dL</span></div>
        <div className="fm-plot" role="img" aria-label="Fasting glucose fell from 112 in August to 96 in December, inside the range of 70 to 99.">
          <div className="zone" style={{ top: `${y(99)}%`, bottom: 0 }}><span>Range 70 to 99</span></div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points={HISTORY.map(([, v], i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke="#2b7a5e" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {HISTORY.map(([date, v], i) => (
            <span key={date} aria-hidden="true">
              <i className="pt" style={{ left: `${x(i)}%`, top: `${y(v)}%` }} />
              <b className="pv" style={{ left: `${x(i)}%`, top: `${y(v)}%` }}>{v}</b>
            </span>
          ))}
        </div>
        <div className="fm-muted" aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2px', marginTop: 8 }}>
          {HISTORY.map(([date]) => <span key={date}>{date}</span>)}
        </div>
        <div style={{ marginTop: 16 }}>
          {[...HISTORY].reverse().slice(0, 3).map(([date, v]) => (
            <div key={date} className="fm-row">
              <span>{date}</span>
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <b style={{ fontWeight: 600 }}>{v}</b>
                <span className={v <= 99 ? 'tag' : 'tag amber'}>{v <= 99 ? 'In range' : 'Above range'}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="fm-note">Example ranges</p>
      </div>
    </Stone>
  )
}

const LDL = [
  ['Oct 6', 128],
  ['Nov 3', 135],
  ['Dec 1', 142],
] as const

export function InsightMock() {
  return (
    <Stone at="20% 100%">
      <div className="fm-stack">
        <div className="fm">
          <div className="fm-h"><strong>For the care team</strong><span className="tag amber">Trending up</span></div>
          <p>John D.&apos;s LDL has risen across the last 3 results.</p>
          <div className="fm-bars">
            {LDL.map(([date, v]) => (
              <div key={date}><b>{v}</b><i style={{ height: v - 80 }} />{date}</div>
            ))}
          </div>
          <div style={{ marginTop: 14 }}><span className="fm-btn pri">Open record</span></div>
        </div>
        <div className="fm">
          <div className="fm-h" style={{ marginBottom: 0 }}><span>Fasting glucose moved back into range.</span><span className="tag">In range</span></div>
          <p className="fm-note">Example ranges</p>
        </div>
      </div>
    </Stone>
  )
}
