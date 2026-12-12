// The front of the site: a live "today" hero (what is on now / next) and the weekly timetable.
import { COURSES, SCHEDULE, TERM } from '../config.js';
import { courseColor } from '../lib/colors.js';
import { formatDuration, formatTime, minutesToTime, nextClassDay, toMinutes } from '../lib/time.js';
import { useNow } from '../hooks/useNow.js';
import Reveal from './Reveal.jsx';

const courseByCode = code => COURSES.find(c => c.code === code) || { title: code, who: '' };

// Marks each of today's slots as done / now / next / later.
function classify(slots, minutes) {
  let nextFound = false;
  return slots.map(([start, end, code, room]) => {
    let state = 'done';
    if (minutes >= toMinutes(start) && minutes < toMinutes(end)) state = 'now';
    else if (minutes < toMinutes(start)) { state = nextFound ? 'later' : 'next'; nextFound = true; }
    return { start, end, code, room, state };
  });
}

function Featured({ items, now }) {
  const current = items.find(i => i.state === 'now');
  const upcoming = items.find(i => i.state === 'next');
  const pick = current || upcoming;

  if (!pick) {
    const later = nextClassDay(SCHEDULE, now.day);
    return (
      <div className="featured is-idle">
        <span className="featured-tag">{items.length ? 'Done for today' : 'No classes today'}</span>
        {later ? (
          <>
            <h2>{later.label}: {later.slot[2]}</h2>
            <p>{courseByCode(later.slot[2]).title} · {formatTime(later.slot[0])} · Room {later.slot[3]}</p>
          </>
        ) : <h2>Enjoy the break</h2>}
      </div>
    );
  }

  const course = courseByCode(pick.code);
  const total = toMinutes(pick.end) - toMinutes(pick.start);
  const elapsed = now.minutes - toMinutes(pick.start);
  const pct = current ? Math.min(100, Math.max(0, (elapsed / total) * 100)) : 0;
  return (
    <div className={`featured is-${current ? 'now' : 'next'}`} style={{ '--accent': courseColor(pick.code) }}>
      <span className="featured-tag">{current ? 'In class now' : 'Up next'}</span>
      <h2>{pick.code} · {course.title}</h2>
      <p>{course.who} · Room {pick.room}</p>
      <div className="featured-time">
        {current
          ? <><strong>{formatDuration(toMinutes(pick.end) - now.minutes)}</strong> left · ends {formatTime(pick.end)}</>
          : <>Starts in <strong>{formatDuration(toMinutes(pick.start) - now.minutes)}</strong> · {formatTime(pick.start)}</>}
      </div>
      {current && <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}><span style={{ width: `${pct}%` }} /></div>}
    </div>
  );
}

export default function Schedule({ syncLabel, syncWarn }) {
  const now = useNow(15000);
  const slots = SCHEDULE[now.day] || [];
  const items = classify(slots, now.minutes);

  return (
    <div id="schedule">
      <Reveal as="section" className="hero" aria-labelledby="today-title">
        <div className="hero-bg" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /></div>
        <div className="hero-head">
          <div>
            <div className="eyebrow">Class schedule · {TERM}</div>
            <h2 id="today-title">Today at a glance</h2>
            <p>{now.label} · Philippine time · verify rooms against the official schedule.</p>
          </div>
          <div className="hero-side">
            <div className="clock" aria-label="Current time in the Philippines">{formatTime(minutesToTime(now.minutes))}</div>
            <div className={`pill${syncWarn ? ' is-warn' : ''}`} role="status"><span className="dot" aria-hidden="true" /><span>{syncLabel}</span></div>
          </div>
        </div>

        <div className="hero-grid">
          <Featured items={items} now={now} />
          <div className="lessons" aria-live="polite">
            {!items.length && <div className="lesson-empty">No classes today. The weekly timetable is below.</div>}
            {items.map(({ start, end, code, room, state }, i) => (
              <div className={`lesson is-${state}`} key={`${start}-${code}-${room}`} style={{ '--accent': courseColor(code), '--i': i }}>
                <div className="lesson-time">{formatTime(start)}<small>{formatTime(end)}</small></div>
                <div className="lesson-body">
                  <strong>{code} · {courseByCode(code).title}</strong>
                  <span>Room {room}</span>
                </div>
                <span className="lesson-tag">{state === 'now' ? 'Now' : state === 'next' ? 'Next' : state === 'later' ? 'Later' : 'Done'}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="panel week-panel" aria-labelledby="week-title">
        <h3 id="week-title">Weekly timetable</h3>
        <p className="panel-desc">Monday has no classes. The current day is highlighted.</p>
        <div className="week-grid">
          {Object.entries(SCHEDULE).map(([day, daySlots]) => (
            <div className={`week-day${day === now.day ? ' is-today' : ''}`} key={day}>
              <h4>{day.slice(0, 3)}</h4>
              {daySlots.map(([start, end, code, room]) => (
                <div className="week-slot" key={`${start}-${code}-${room}`} style={{ '--accent': courseColor(code) }}>
                  <b>{code}</b>
                  <span>{formatTime(start)} – {formatTime(end)}</span>
                  <span>Room {room}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
