import { AlignLeft, Calendar, CheckSquare, ChevronDown, CircleDot, GripVertical, Hash, Lock, LockOpen } from 'lucide-react'
import Stone from './Stone'

// Fictional demo data.
export function FormHeroMock() {
  return (
    <Stone at="70% 40%" priority>
      <div className="fm">
        <div className="fm-brand"><b>N</b>Northside Health</div>
        <div className="fm-h"><strong>New patient intake</strong><span className="tag">Published</span></div>
        <div className="fm-label">Full name</div>
        <div className="fm-input">John D.</div>
        <div className="fm-label">Date of birth</div>
        <div className="fm-input">04/12/1984<Calendar size={16} aria-hidden /></div>
        <div className="fm-label">Primary goal</div>
        <div className="fm-input">Better sleep and energy<ChevronDown size={16} aria-hidden /></div>
        <div className="fm-label">What would you like help with?</div>
        <div className="fm-check"><i className="on" />Sleep</div>
        <div className="fm-check"><i className="on" />Nutrition</div>
        <div className="fm-check"><i />Exercise</div>
        <div style={{ marginTop: 16 }}><span className="fm-btn pri">Submit</span></div>
      </div>
    </Stone>
  )
}

export const FIELD_TYPES = [
  { Icon: AlignLeft, label: 'Text' },
  { Icon: Hash, label: 'Number' },
  { Icon: Calendar, label: 'Date' },
  { Icon: ChevronDown, label: 'Dropdown' },
  { Icon: CheckSquare, label: 'Checkbox' },
  { Icon: CircleDot, label: 'Radio' },
]

export function BuilderMock() {
  return (
    <Stone at="0% 60%">
      <div className="fm">
        <div className="fm-h"><strong>New patient intake</strong><span className="fm-btn pri">Publish</span></div>
        <div className="fm-builder">
          <div className="fm-palette">
            {FIELD_TYPES.map(({ Icon, label }) => (
              <div key={label} className="fm-chip"><Icon size={15} aria-hidden />{label}</div>
            ))}
          </div>
          <div>
            <div className="fm-block"><GripVertical size={15} aria-hidden />Full name<small>Text</small></div>
            <div className="fm-block"><GripVertical size={15} aria-hidden />Date of birth<small>Date</small></div>
            <div className="fm-block drag"><GripVertical size={15} aria-hidden />Primary goal<small>Dropdown</small></div>
            <div className="fm-block"><GripVertical size={15} aria-hidden />Current weight<small>Number</small></div>
            <div className="fm-drop">Drop a field here</div>
          </div>
        </div>
      </div>
    </Stone>
  )
}

const ACCESS: [string, boolean][] = [
  ['Full name', true],
  ['Primary goal', true],
  ['Allergies', true],
  ['Home address', false],
  ['Insurance ID', false],
]

export function AccessMock() {
  return (
    <Stone at="100% 60%">
      <div className="fm">
        <div className="fm-h"><strong>New patient intake</strong><span className="fm-muted">AI Accessible</span></div>
        {ACCESS.map(([field, on]) => (
          <div key={field} className="fm-row">
            <span>{field}</span>
            <span role="img" aria-label={on ? 'AI Accessible on' : 'AI Accessible off'} className={on ? 'fm-sw' : 'fm-sw off'} />
          </div>
        ))}
        <p className="fm-muted" style={{ marginTop: 12 }}>Your AI can use 3 of 5 fields.</p>
      </div>
    </Stone>
  )
}

const FORMS: [string, string, boolean][] = [
  ['New patient intake', 'Contact details and goals', true],
  ['Health history', 'Medications and allergies', true],
  ['Visit feedback', 'Scheduling and front desk', false],
]

export function EncryptionMock() {
  return (
    <Stone at="35% 100%">
      <div className="fm">
        <div className="fm-h"><strong>Your forms</strong><span className="fm-muted">Encryption</span></div>
        {FORMS.map(([name, about, on]) => {
          const Icon = on ? Lock : LockOpen
          return (
            <div key={name} className="fm-row">
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Icon size={18} aria-hidden style={{ flex: 'none' }} />
                <span>{name}<br /><span className="fm-muted">{about}</span></span>
              </span>
              <span role="img" aria-label={on ? 'Encryption on' : 'Encryption off'} className={on ? 'fm-sw' : 'fm-sw off'} />
            </div>
          )
        })}
      </div>
    </Stone>
  )
}
