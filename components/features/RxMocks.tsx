import { Search } from 'lucide-react'
import Frame from '@/components/website1/mock/Frame'
import Scope from '@/components/website1/mock/Scope'
import { MockFrame } from '@/components/website1/ui'
import './mocks.css'

// Fictional demo data.
const ROWS = [
  { med: 'Metformin 500 mg', how: '1 tablet twice daily with meals', status: 'Refill due' },
  { med: 'Vitamin D3 2,000 IU', how: '1 capsule daily', status: 'Active' },
  { med: 'Levothyroxine 50 mcg', how: '1 tablet each morning', status: 'Active' },
]

/** A picture, not an interface: the prescription list behind, a refill text in front. */
export function RxHeroMock() {
  return (
    <MockFrame className="md:h-[600px]">
      <Scope className="fl-hero fl-hero-rx">
        <div role="img" aria-label="John D.'s prescriptions: Metformin refill due, Vitamin D3 and Levothyroxine active. A refill text from Northside Health is answered YES and sent to the care team.">
          <div className="fl-list" aria-hidden="true">
            <div className="fl-head"><strong>John D.</strong><small>Prescriptions</small></div>
            {ROWS.map((r) => (
              <div key={r.med} className="fl-med">
                <div>
                  <b>{r.med}</b>
                  <small>{r.how}</small>
                </div>
                <span className={`tag${r.status === 'Active' ? '' : ' amber'}`}>{r.status}</span>
              </div>
            ))}
          </div>
          <div className="fl-sms" aria-hidden="true">
            <div className="fl-head"><strong>Northside Health</strong><small>Text message</small></div>
            <p className="fl-bubble">Hi John, it&apos;s almost time for a refill. Reply YES and our team will follow up.</p>
            <p className="fl-bubble reply">YES</p>
            <small className="fl-sent">Sent to your care team</small>
          </div>
        </div>
      </Scope>
    </MockFrame>
  )
}

const FIELDS = [
  { label: 'Instructions', value: 'Take 1 tablet twice daily with meals' },
  { label: 'Prescriber', value: 'Dr. Reyes' },
  { label: 'Start date', value: 'November 18' },
  { label: 'Refill reminder', value: '5 days before the patient runs out' },
  { label: 'Notes', value: 'Review at the 90-day follow-up.' },
]

export function RxDetailMock() {
  return (
    <Frame h={[500, 510, 490, 490]}>
      <div className="panel cut">
        <div className="panel-h"><strong>Metformin 500 mg</strong><span className="fl-btn">Edit</span></div>
        {FIELDS.map((f) => (
          <div key={f.label} className="fl-field">
            <small>{f.label}</small>
            {f.value}
          </div>
        ))}
      </div>
    </Frame>
  )
}

const LIST = [
  { med: 'Magnesium glycinate', strength: '200 mg capsule' },
  { med: 'Metformin', strength: '500 mg tablet' },
  { med: 'Levothyroxine', strength: '50 mcg tablet' },
  { med: 'Vitamin D3', strength: '2,000 IU capsule' },
  { med: 'Omega-3', strength: '1,000 mg softgel' },
]

export function RxListMock() {
  return (
    <Frame h={[520, 520, 500, 500]}>
      <div className="panel cut">
        <div className="panel-h"><strong>Medication list</strong><span>Northside Health</span></div>
        <div className="fl-search"><Search size={15} /> Search medications</div>
        <div className="fl-rows">
          {LIST.map((m) => (
            <div key={m.med} className="fl-row">
              <div><b>{m.med}</b><small>{m.strength}</small></div>
              <span className="fl-btn">Select</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  )
}

export function RxReminderMock() {
  return (
    <Frame h={[460, 480, 440, 440]}>
      <div className="panel cut">
        <div className="panel-h"><strong>Text messages</strong><span>John D.</span></div>
        <div className="fl-msg">Hi John, your metformin is due for a refill in 5 days. Reply here with any questions.</div>
        <div className="fl-msg me">I missed this morning&apos;s dose. Should I take two tonight?</div>
        <div className="fl-msg">That is a question for your care team. I have sent it to them.</div>
        <div className="fl-escalated">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
            <b style={{ fontSize: 14 }}>Dosing question</b>
            <span className="tag amber">Needs review</span>
          </div>
          <p style={{ fontSize: 13, color: '#6e6e73', marginTop: 6 }}>John D. · Sent to Dr. Reyes</p>
        </div>
      </div>
    </Frame>
  )
}
