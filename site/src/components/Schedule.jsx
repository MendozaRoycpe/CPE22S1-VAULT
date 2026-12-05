import { useEffect, useState } from 'react';
import { COURSES, SCHEDULE } from '../config.js';
import { formatTime, manilaNow, toMinutes } from '../lib/time.js';

const courseByCode = code => COURSES.find(c => c.code === code) || { title: code, who: '' };

function slotState(now, start, end, nextFound) {
  if (now.minutes >= toMinutes(start) && now.minutes < toMinutes(end)) return ['now', 'Now', nextFound];
  if (now.minutes < toMinutes(start)) return nextFound ? ['later', 'Later', true] : ['next', 'Next', true];
  return ['done', 'Done', nextFound];
}

export default function Schedule() {
  const [now, setNow] = useState(() => manilaNow());
  useEffect(() => {
    const timer = setInterval(() => setNow(manilaNow()), 60000);
    return () => clearInterval(timer);
  }, []);

  const slots = SCHEDULE[now.day] || [];
  let nextFound = false;

  return (
    <section id="schedule" aria-labelledby="schedule-title">
      <div className="section-head">
        <div>
          <h2 id="schedule-title">Class schedule</h2>
          <p>Today's classes and the weekly timetable. Times are Philippine time. Verify rooms against the official schedule.</p>
        </div>
      </div>
      <div className="schedule-grid">
        <div className="panel">
          <h3>Today</h3>
          <p className="panel-desc">{now.label}</p>
          <div className="today-list" aria-live="polite">
            {!slots.length && <div className="file-empty">No classes today.</div>}
            {slots.map(([start, end, code, room]) => {
              const [state, tag, found] = slotState(now, start, end, nextFound);
              nextFound = found;
              const course = courseByCode(code);
              return (
                <div className={`today-item is-${state}`} key={`${start}-${code}-${room}`}>
                  <div className="today-time">{formatTime(start)}<br />{formatTime(end)}</div>
                  <div className="today-title">
                    <strong>{code} · {course.title}</strong>
                    <span>Room {room}{course.who ? ` · ${course.who}` : ''}</span>
                  </div>
                  <span className="today-tag">{tag}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="panel">
          <h3>Weekly timetable</h3>
          <p className="panel-desc">Monday has no classes.</p>
          <div className="week-grid">
            {Object.entries(SCHEDULE).map(([day, daySlots]) => (
              <div className={`week-day${day === now.day ? ' is-today' : ''}`} key={day}>
                <h4>{day.slice(0, 3)}</h4>
                {daySlots.map(([start, end, code, room]) => (
                  <div className="week-slot" key={`${start}-${code}-${room}`}>
                    <b>{code}</b>
                    <span>{formatTime(start)} – {formatTime(end)} · {room}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
