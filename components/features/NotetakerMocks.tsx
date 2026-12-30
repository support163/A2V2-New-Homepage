import Stone from './Stone'

// Fictional demo data.
const LINES = [
  ['00:12', 'Dr. Reyes', 'How have you been sleeping since we changed your evening routine?'],
  ['00:21', 'John D.', 'Better. About seven hours most nights, with one bad night on Sunday.'],
  ['00:48', 'Dr. Reyes', 'And your energy during the day?'],
  ['00:55', 'John D.', 'Steadier in the afternoons. I have not needed the second coffee.'],
  ['01:30', 'Dr. Reyes', 'Are you still taking the magnesium at night?'],
  ['01:37', 'John D.', 'Yes, every night.'],
]

export function NoteHeroMock() {
  return (
    <Stone at="30% 50%" priority>
      <div className="fm">
        <div className="fm-h"><strong>Follow-up · John D.</strong><span className="tag">Transcript ready</span></div>
        <p className="fm-muted" style={{ marginBottom: 8 }}>Meeting ended · Tue 10:30 AM · Dr. Reyes</p>
        {LINES.slice(0, 3).map(([time, who, text]) => (
          <div key={time} className="fm-line"><time>{time}</time><div><b>{who}</b>{text}</div></div>
        ))}
        <div className="fm-row"><span className="fm-muted">Saved for your team</span><span className="fm-btn">Open transcript</span></div>
      </div>
    </Stone>
  )
}

export function TranscriptMock() {
  return (
    <Stone at="0% 30%">
      <div className="fm">
        <div className="fm-h"><strong>Finished transcript</strong><span className="fm-muted">Northside Health · Tue 10:30 AM</span></div>
        {LINES.map(([time, who, text]) => (
          <div key={time} className="fm-line"><time>{time}</time><div><b>{who}</b>{text}</div></div>
        ))}
        <div className="fm-row"><span className="fm-muted">Saved for your team</span></div>
      </div>
    </Stone>
  )
}

export function DraftMock() {
  return (
    <Stone at="100% 20%">
      <div className="fm-pair xl:grid-cols-2 xl:items-start">
        <div className="fm">
          <div className="fm-h"><strong>Transcript</strong><span className="fm-muted">John D.</span></div>
          <p>&ldquo;Better. <mark>About seven hours most nights</mark>, with one bad night on Sunday.&rdquo;</p>
          <p style={{ marginTop: 10 }}>&ldquo;<mark>Steadier in the afternoons.</mark> I have not needed the second coffee.&rdquo;</p>
          <p style={{ marginTop: 10 }}>&ldquo;<mark>Yes, every night.</mark>&rdquo;</p>
        </div>
        <div className="fm">
          <div className="fm-h"><strong>Follow-up check-in</strong><span className="tag amber">Draft</span></div>
          <div className="fm-field"><small>Sleep</small>About 7 hours most nights</div>
          <div className="fm-field"><small>Energy</small>Steadier in the afternoons</div>
          <div className="fm-field"><small>Magnesium at night</small>Taking it every night</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}><span className="fm-btn pri">Review draft</span><span className="fm-btn">Edit</span></div>
        </div>
      </div>
    </Stone>
  )
}

export function MeetingsMock() {
  return (
    <Stone at="60% 100%">
      <div className="fm-stack">
        <div className="fm">
          <div className="fm-h"><strong>Booked</strong><span className="tag">Google Meet</span></div>
          <div className="fm-row"><span>Follow-up with John D.<br /><span className="fm-muted">Tuesday · 10:30 AM · Dr. Reyes</span></span><span className="fm-btn">Join</span></div>
        </div>
        <div className="fm">
          <div className="fm-brand"><b>N</b>Northside Health</div>
          <div className="fm-tabs"><span>Home</span><span>Care Plan</span><span className="on">Meetings</span><span>Labs</span></div>
          <div className="fm-row"><span>Follow-up<br /><span className="fm-muted">Tuesday · 10:30 AM · Dr. Reyes</span></span><span className="fm-btn pri">Join</span></div>
          <div className="fm-row"><span>Check-in<br /><span className="fm-muted">Nov 3 · Dr. Reyes</span></span><span className="tag grey">Completed</span></div>
        </div>
      </div>
    </Stone>
  )
}
