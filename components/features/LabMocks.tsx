import { Check, FileUp, type LucideIcon } from 'lucide-react'
import Frame from '@/components/website1/mock/Frame'
import Scope from '@/components/website1/mock/Scope'
import { MockFrame } from '@/components/website1/ui'
import './mocks.css'

// Fictional demo data.
const VALUES = [
  { name: 'HbA1c', value: '5.6', unit: '%', flag: '' },
  { name: 'Fasting glucose', value: '96', unit: 'mg/dL', flag: '' },
  { name: 'LDL', value: '142', unit: 'mg/dL', flag: 'Above range' },
]

/** Placeholder lines of the report: width in %, and whether the AI picked the line out. */
const REPORT_LINES: [number, boolean][] = [
  [92, false], [84, true], [70, false], [88, true], [62, false], [80, true],
  [90, false], [74, false], [86, false], [58, false], [82, false], [68, false],
]

/** A picture of the review step: the report behind, the extracted values in front. */
export function LabHeroMock() {
  return (
    <MockFrame className="h-[440px] md:h-[600px]">
      <Scope className="fl-hero">
        <div role="img" aria-label="A lab report with three lines highlighted, and the extracted values ready for review: HbA1c 5.6%, fasting glucose 96 mg/dL, LDL 142 mg/dL above range.">
          <div className="fl-paper" aria-hidden="true">
            <h4>Lab report</h4>
            <small>lab-report-john-d.pdf</small>
            <div className="fl-lines">
              {REPORT_LINES.map(([width, found], i) => (
                <div key={i} className={found ? 'found' : undefined} style={{ width: `${width}%` }}><i /></div>
              ))}
            </div>
          </div>
          <div className="fl-card" aria-hidden="true">
            <div className="fl-card-h">
              <strong>Extracted values</strong>
              <span className="tag amber">Ready for review</span>
            </div>
            {VALUES.map((v) => (
              <div key={v.name} className="fl-item">
                <span>{v.name}</span>
                <span className="fl-item-v">
                  {v.flag && <span className="tag amber">{v.flag}</span>}
                  <b>{v.value}<i>{v.unit}</i></b>
                </span>
              </div>
            ))}
            {/* Part of the picture only, so these are not buttons. */}
            <div className="fl-actions">
              <span className="primary">Confirm values</span>
              <span>Edit</span>
            </div>
          </div>
        </div>
      </Scope>
    </MockFrame>
  )
}

const STEPS: { label: string; state: 'done' | 'now' | 'next' }[] = [
  { label: 'Report uploaded', state: 'done' },
  { label: 'Reading the document', state: 'done' },
  { label: 'Extracting values', state: 'now' },
  { label: 'Waiting for team review', state: 'next' },
]

export function LabUploadMock() {
  const Upload: LucideIcon = FileUp
  return (
    <Frame h={[520, 540, 520, 520]}>
      <div className="panel cut">
        <div className="panel-h"><strong>Upload a lab report</strong><span>John D.</span></div>
        <div className="fl-drop">
          <Upload size={26} color="#1d1d1f" />
          <b style={{ fontSize: 14 }}>Drop a PDF here</b>
          <small>lab-report-john-d.pdf</small>
        </div>
        {STEPS.map((s) => (
          <div key={s.label} className="fl-step" style={{ color: s.state === 'next' ? '#86868b' : undefined }}>
            <span className={`fl-dot ${s.state}`}>{s.state === 'done' && <Check size={12} strokeWidth={3} />}</span>
            {s.label}
          </div>
        ))}
        <div className="fl-progress"><i /></div>
      </div>
    </Frame>
  )
}

export function LabReviewMock() {
  return (
    <Frame h={[460, 440, 430, 430]}>
      <div className="panel cut">
        <div className="panel-h"><strong>Review values</strong><span className="tag grey">Draft</span></div>
        <div className="fl-rows">
          {VALUES.map((v) => (
            <div key={v.name} className="fl-row" style={{ flexWrap: 'wrap' }}>
              <div>
                <b>{v.name}</b>
                <small>{v.value} {v.unit}{v.flag && ` · ${v.flag}`}</small>
              </div>
              <div className="fl-side">
                <span className="fl-btn">Edit</span>
                <span className="fl-btn pri">Confirm</span>
              </div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: '#86868b', marginTop: 16 }}>Nothing is saved to the record until your team confirms it.</p>
      </div>
    </Frame>
  )
}

function Chart({ name, from, to, unit, path, start, end }: { name: string; from: string; to: string; unit: string; path: string; start: number; end: number }) {
  return (
    <div className="fl-chart">
      <header>
        <b style={{ fontSize: 14 }}>{name}</b>
        <span className="fl-val">{to}<i>{unit}</i></span>
      </header>
      <div style={{ position: 'relative' }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={`${path}V100H4z`} fill="rgba(63,182,139,.14)" />
          <path d={path} fill="none" stroke="#3fb68b" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {[{ x: 4, y: start }, { x: 96, y: end }].map((p) => (
          <span key={p.x} style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, width: 9, height: 9, margin: '-4.5px 0 0 -4.5px', borderRadius: '50%', background: '#3fb68b' }} />
        ))}
      </div>
      <div className="fl-axis"><span>Previous · {from}</span><span>Latest · {to}</span></div>
    </div>
  )
}

export function LabTrendMock() {
  return (
    <Frame h={[600, 600, 580, 580]}>
      <div className="panel cut">
        <div className="panel-h"><strong>Trends</strong><span>John D.</span></div>
        <Chart name="HbA1c" from="5.9" to="5.6" unit="%" path="M4 25C32 30 62 62 96 70" start={25} end={70} />
        <Chart name="Fasting glucose" from="105" to="96" unit="mg/dL" path="M4 20C30 34 64 58 96 68" start={20} end={68} />
      </div>
    </Frame>
  )
}
