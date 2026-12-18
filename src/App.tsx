import { useEffect, useMemo, useRef, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { App as CapacitorApp } from "@capacitor/app";
import {
  categoryMeta,
  filters,
  findProgram,
  programs,
  type Category,
  type Program,
  type Tone,
} from "./data";
import { Icon } from "./Icon";

type Screen =
  | { name: "home" }
  | { name: "detail" }
  | { name: "progress" }
  | { name: "profile" }
  | { name: "programs" }
  | { name: "program"; id: string };

const STORAGE_KEY = "vital.done.v1";

function loadDone(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, number>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [stack, setStack] = useState<Screen[]>([{ name: "home" }]);
  const [done, setDone] = useState<Record<string, number>>(loadDone);
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [toast, setToast] = useState<string | null>(null);

  const screen = stack[stack.length - 1];

  // The Android back button and the back gesture read the stack here.
  const stackRef = useRef(stack);
  stackRef.current = stack;

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let remove: (() => void) | undefined;
    let active = true;

    CapacitorApp.addListener("backButton", () => {
      const s = stackRef.current;
      if (s.length > 1) {
        setStack(s.slice(0, -1));
      } else if (s[0].name !== "home") {
        // A tab is the first screen. Back goes to Home, then the next back exits.
        setStack([{ name: "home" }]);
      } else {
        void CapacitorApp.exitApp();
      }
    }).then((handle) => {
      if (active) remove = () => void handle.remove();
    });

    return () => {
      active = false;
      remove?.();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  }, [done]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  function go(next: Screen) {
    setStack((s) => [...s, next]);
  }

  function openTab(next: Screen) {
    setStack([next]);
  }

  function back() {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }

  function doneCount(p: Program) {
    const value = done[p.id];
    return Math.min(value === undefined ? p.seedDone : value, p.days.length);
  }

  function completeSession(p: Program) {
    const next = Math.min(doneCount(p) + 1, p.days.length);
    setDone((d) => ({ ...d, [p.id]: next }));
    setToast(
      next >= p.days.length
        ? `${p.title} is complete`
        : `Session saved · ${next} of ${p.days.length} ${p.unit}`,
    );
  }

  return (
    <div className="app">
      <main className="screen" key={screen.name === "program" ? screen.id : screen.name}>
        {screen.name === "home" && <HomeView go={go} doneCount={doneCount} />}
        {screen.name === "detail" && (
          <DetailView back={back} onStart={() => completeSession(findProgram("strength"))} />
        )}
        {screen.name === "progress" && <ProgressView doneCount={doneCount} />}
        {screen.name === "profile" && <ProfileView doneCount={doneCount} />}
        {screen.name === "programs" && (
          <ProgramsView
            filter={filter}
            setFilter={setFilter}
            go={go}
            doneCount={doneCount}
          />
        )}
        {screen.name === "program" && (
          <ProgramView
            key={screen.id}
            program={findProgram(screen.id)}
            done={doneCount(findProgram(screen.id))}
            back={back}
            onStart={completeSession}
          />
        )}
      </main>

      {(screen.name === "home" ||
        screen.name === "progress" ||
        screen.name === "programs" ||
        screen.name === "profile") && (
        <TabBar active={screen.name} onSelect={openTab} />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

/* ---------------------------------- shell --------------------------------- */

function TabBar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (s: Screen) => void;
}) {
  const tabs = [
    { id: "home", label: "Home", icon: "home" },
    { id: "progress", label: "Progress", icon: "chart" },
    { id: "programs", label: "Workouts", icon: "flame" },
    { id: "profile", label: "Profile", icon: "user" },
  ] as const;

  return (
    <nav className="tabs">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tab${active === t.id ? " is-active" : ""}`}
          onClick={() => onSelect({ name: t.id } as Screen)}
        >
          <Icon name={t.icon} size={22} />
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

function SectionHead({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="row between">
      <h2 className="h3">{title}</h2>
      {action && (
        <button type="button" className="link" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}

function Tag({ children, tone }: { children: React.ReactNode; tone: Tone }) {
  return <span className={`tag tone-${tone}`}>{children}</span>;
}

/* ---------------------------------- home ---------------------------------- */

function HomeView({
  go,
  doneCount,
}: {
  go: (s: Screen) => void;
  doneCount: (p: Program) => number;
}) {
  const strength = findProgram("strength");
  const cardio = findProgram("cardio");
  const steps = 8420;
  const goal = 10000;

  return (
    <div className="page">
      <header className="head">
        <div>
          <p className="caption muted">MONDAY, 3 DEC</p>
          <h1 className="h3">Hi, Ava</h1>
        </div>
        <div className="avatar">AC</div>
      </header>

      <div className="body">
        <section className="hero">
          <div className="row between">
            <span className="caption soft">DAILY STEP GOAL</span>
            <span className="badge">
              <Icon name="flame" size={12} /> 12 day streak
            </span>
          </div>
          <div className="steps">
            <strong>{steps.toLocaleString("en-US")}</strong>
            <span className="small soft">/ {goal.toLocaleString("en-US")} steps</span>
          </div>
          <div className="track onDark">
            <div className="track-fill" style={{ width: `${(steps / goal) * 100}%` }} />
          </div>
          <div className="row between">
            <HeroStat value="420" label="Kcal burned" />
            <HeroStat value="32 min" label="Active" />
            <HeroStat value="9 hrs" label="Standing" />
          </div>
        </section>

        <section className="stack">
          <SectionHead
            title="Today's plan"
            action="See all"
            onAction={() => go({ name: "programs" })}
          />
          <PlanRow
            tone="green"
            title={strength.title}
            meta={`${strength.minutes} min · Day 1 · ${doneCount(strength)} of ${strength.days.length} done`}
            onOpen={() => go({ name: "detail" })}
          />
          <PlanRow
            tone="blue"
            title="Morning run"
            meta="24 min · 3.2 km"
            onOpen={() => go({ name: "program", id: cardio.id })}
          />
        </section>

        <section className="card stack">
          <SectionHead title="This week" action="+18% vs last" />
          <div className="bars">
            {[32, 48, 28, 64, 40, 76, 56].map((h, i) => (
              <div
                key={i}
                className={`bar${i === 5 ? " is-strong" : ""}`}
                style={{ height: h }}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="stack-sm">
      <strong className="h3">{value}</strong>
      <span className="caption soft">{label}</span>
    </div>
  );
}

function PlanRow({
  tone,
  title,
  meta,
  onOpen,
}: {
  tone: Tone;
  title: string;
  meta: string;
  onOpen: () => void;
}) {
  return (
    <button type="button" className="plan-row" onClick={onOpen}>
      <span className={`thumb tone-${tone}`}>
        <Icon name="flame" size={22} />
      </span>
      <span className="plan-copy">
        <span className="plan-title">{title}</span>
        <span className="small muted">{meta}</span>
      </span>
      <span className="plan-start">Start</span>
    </button>
  );
}

/* --------------------------------- detail ---------------------------------- */

function DetailView({ back, onStart }: { back: () => void; onStart: () => void }) {
  const p = findProgram("strength");
  const day = p.days[0];

  return (
    <>
      <div className="detail-hero tone-green">
        <div className="hero-art">
          <Icon name="flame" size={64} />
        </div>
        <button type="button" className="round-btn" onClick={back} aria-label="Back">
          <Icon name="left" size={20} />
        </button>
        <button type="button" className="round-btn right" aria-label="Save">
          <Icon name="bookmark" size={20} />
        </button>
      </div>

      <div className="detail-body">
        <p className="caption primary">STRENGTH · INTERMEDIATE</p>
        <h1 className="h2">{p.title}</h1>
        <p className="small muted">
          Three supersets that build total-body power. Dumbbells only, 32 minutes.
        </p>
        <div className="meta-row">
          <Meta icon="clock" label="32 min" />
          <Meta icon="flame" label="420 kcal" />
          <Meta icon="star" label="4.8" />
        </div>
        <hr className="divider" />
        <h2 className="h3">Exercises</h2>
        <ul className="ex-list">
          {day.exercises.slice(0, 3).map((ex, i) => (
            <li key={ex.name} className="ex-row">
              <span className="ex-num">{i + 1}</span>
              <span className="ex-copy">
                <span className="ex-name">{ex.name}</span>
                <span className="small muted">{ex.detail}</span>
              </span>
              <Icon name="right" size={18} className="muted" />
            </li>
          ))}
        </ul>
        <div className="action-bar">
          <button type="button" className="btn" onClick={onStart}>
            <Icon name="play" size={18} /> Start workout
          </button>
        </div>
      </div>
    </>
  );
}

function Meta({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="meta">
      <Icon name={icon} size={16} className="muted" />
      <span className="caption">{label}</span>
    </span>
  );
}

/* -------------------------------- programs -------------------------------- */

function ProgramsView({
  filter,
  setFilter,
  go,
  doneCount,
}: {
  filter: "all" | Category;
  setFilter: (f: "all" | Category) => void;
  go: (s: Screen) => void;
  doneCount: (p: Program) => number;
}) {
  const list = useMemo(
    () => programs.filter((p) => filter === "all" || p.category === filter),
    [filter],
  );
  const featured = list[0];
  const rest = list.slice(1);

  return (
    <div className="page">
      <header className="head">
        <div>
          <h1 className="h2">Programs</h1>
          <p className="small muted">4 categories · 4 programs</p>
        </div>
        <button type="button" className="round-btn light" aria-label="Filters">
          <Icon name="settings" size={18} />
        </button>
      </header>

      <div className="chips">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`chip${filter === f.id ? " is-active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="body">
        {filter === "all" ? (
          <SectionHead title="Popular programs" action="See all" />
        ) : (
          <SectionHead
            title={`${categoryMeta[filter].label} programs`}
            action="Clear filter"
            onAction={() => setFilter("all")}
          />
        )}

        {featured && (
          <button
            type="button"
            className={`feature tone-${featured.tone}`}
            onClick={() => go({ name: "program", id: featured.id })}
          >
            <div className="feature-art">
              <Icon name="flame" size={40} />
            </div>
            <div className="feature-body">
              <div className="row gap-sm">
                <Tag tone={featured.tone}>{categoryMeta[featured.category].label}</Tag>
                <span className="caption muted">
                  {featured.weeks} weeks · {featured.perWeek}
                </span>
              </div>
              <h2 className="h3">{featured.title}</h2>
              <p className="small muted">{featured.lede}</p>
              <div className="progress-line">
                <span className="caption muted">
                  {doneCount(featured)} of {featured.days.length} {featured.unit} done
                </span>
              </div>
            </div>
          </button>
        )}

        <div className={filter === "all" ? "grid" : "stack"}>
          {rest.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`pcard tone-${p.tone}`}
              onClick={() => go({ name: "program", id: p.id })}
            >
              <div className="pcard-art">
                <Icon name="flame" size={26} />
              </div>
              <div className="pcard-body">
                <Tag tone={p.tone}>{categoryMeta[p.category].label}</Tag>
                <span className="pcard-title">{p.title}</span>
                <span className="caption muted">
                  {p.weeks} weeks · {p.perWeek}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- program --------------------------------- */

function ProgramView({
  program,
  done,
  back,
  onStart,
}: {
  program: Program;
  done: number;
  back: () => void;
  onStart: (p: Program) => void;
}) {
  const [dayIndex, setDayIndex] = useState(0);
  const day = program.days[dayIndex];
  const pct = Math.round((done / program.days.length) * 100);

  return (
    <div className={`program-screen tone-${program.tone}`}>
      <div className="hero-sm">
        <div className="hero-art">
          <Icon name="flame" size={40} />
        </div>
        <button type="button" className="round-btn" onClick={back} aria-label="Back">
          <Icon name="left" size={20} />
        </button>
        <button type="button" className="round-btn right" aria-label="Save">
          <Icon name="bookmark" size={20} />
        </button>
      </div>

      <div className="program-body">
        <p className="caption" style={{ color: `var(--tone)` }}>
          {program.kicker}
        </p>
        <h1 className="h2">{program.title}</h1>
        <p className="small muted">{program.lede}</p>

        <div className="meta-row">
          <Meta icon="calendar" label={program.perWeek} />
          <Meta icon="clock" label={`${program.minutes} min`} />
          <Meta icon="star" label={program.countLabel} />
        </div>

        <div className="prog-card">
          <div className="row between">
            <span className="small strong">Week 1 of {program.weeks}</span>
            <span className="caption muted">
              {done} of {program.days.length} {program.unit}
            </span>
          </div>
          <div className="track">
            <div
              className="track-fill"
              style={{ width: `${pct}%`, background: "var(--tone)" }}
            />
          </div>
        </div>

        <div className="days">
          {program.days.map((d, i) => (
            <button
              key={d.label}
              type="button"
              className={`day${i === dayIndex ? " is-active" : ""}`}
              onClick={() => setDayIndex(i)}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="row between">
          <h2 className="h3">Exercises · {day.exercises.length}</h2>
          <span className="caption muted">{program.minutes} min</span>
        </div>

        <ul className="ex-list">
          {day.exercises.map((ex, i) => (
            <li key={`${day.label}-${ex.name}`} className="ex-row">
              <span className={`ex-num tone-${program.tone}`}>{i + 1}</span>
              <span className="ex-copy">
                <span className="ex-name">{ex.name}</span>
                <span className="caption muted">{ex.detail}</span>
              </span>
              <Icon name="right" size={18} className="muted" />
            </li>
          ))}
        </ul>

        <div className="action-bar">
          <button type="button" className="btn" onClick={() => onStart(program)}>
            <Icon name="play" size={18} />{" "}
            {day.label.startsWith("Day ")
              ? `Start day ${day.label.slice(4)}`
              : `Start ${day.label.toLowerCase()}`}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- progress -------------------------------- */

function ProgressView({ doneCount }: { doneCount: (p: Program) => number }) {
  const [range, setRange] = useState("Week");
  const bars = range === "Week" ? [44, 72, 56, 96, 64, 112, 80] : [60, 80, 52, 90, 70, 100, 84];

  return (
    <div className="page">
      <header className="head">
        <h1 className="h2">Progress</h1>
        <button type="button" className="round-btn light" aria-label="Calendar">
          <Icon name="calendar" size={18} />
        </button>
      </header>

      <div className="body">
        <div className="seg">
          {["Week", "Month", "Year"].map((r) => (
            <button
              key={r}
              type="button"
              className={`seg-item${range === r ? " is-active" : ""}`}
              onClick={() => setRange(r)}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="card stack">
          <div className="row between">
            <div className="stack-sm">
              <span className="small muted">Steps this week</span>
              <strong className="h3">56,180</strong>
            </div>
            <span className="tag tone-green">+12%</span>
          </div>
          <div className="bars tall">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`bar${i === 5 ? " is-strong" : ""}`}
                style={{ height: h }}
              />
            ))}
          </div>
          <div className="row between">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} className={`caption${i === 5 ? " primary" : " muted"}`}>
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="grid">
          <Stat icon="heart" value="68 bpm" label="Avg. heart rate" tone="orange" />
          <Stat icon="moon" value="7h 20m" label="Sleep average" tone="green" />
          <Stat icon="flame" value="2,140" label="Calories / day" tone="orange" />
          <Stat
            icon="check"
            value={`${programs.reduce((n, p) => n + doneCount(p), 0)} of 16`}
            label="Workouts done"
            tone="green"
          />
        </div>

        <div className="card soft-green row gap-md">
          <span className="round-icon tone-green">
            <Icon name="star" size={20} />
          </span>
          <div className="stack-sm">
            <span className="body-strong">New personal best</span>
            <span className="small muted">Fastest 5K: 24:18</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon,
  value,
  label,
  tone,
}: {
  icon: string;
  value: string;
  label: string;
  tone: Tone;
}) {
  return (
    <div className="card stack-sm">
      <span className={`icon tone-${tone}`}>
        <Icon name={icon} size={18} />
      </span>
      <strong className="h3">{value}</strong>
      <span className="caption muted">{label}</span>
    </div>
  );
}

/* --------------------------------- profile -------------------------------- */

function ProfileView({ doneCount }: { doneCount: (p: Program) => number }) {
  const [reminders, setReminders] = useState(true);

  return (
    <div className="page">
      <header className="head">
        <h1 className="h2">Profile</h1>
        <button type="button" className="round-btn light" aria-label="Settings">
          <Icon name="settings" size={18} />
        </button>
      </header>

      <div className="body">
        <div className="person">
          <div className="avatar big">AC</div>
          <h2 className="h3">Ava Chen</h2>
          <span className="small muted">Member since March 2024</span>
        </div>

        <div className="card stats">
          <div className="stack-sm center">
            <strong className="h3">{programs.reduce((n, p) => n + doneCount(p), 0) + 124}</strong>
            <span className="caption muted">Workouts</span>
          </div>
          <div className="stack-sm center">
            <strong className="h3">12</strong>
            <span className="caption muted">Day streak</span>
          </div>
          <div className="stack-sm center">
            <strong className="h3">64</strong>
            <span className="caption muted">Hours</span>
          </div>
        </div>

        <div className="list">
          <Row icon="target" label="Goals & targets" />
          <Row
            icon="bell"
            label="Reminders"
            right={
              <button
                type="button"
                role="switch"
                aria-checked={reminders}
                aria-label="Reminders"
                className={`toggle${reminders ? " is-on" : ""}`}
                onClick={() => setReminders((v) => !v)}
              >
                <span />
              </button>
            }
          />
          <Row icon="wifi" label="Connected devices" />
          <Row icon="card" label="Subscription" right={<span className="caption primary">Pro</span>} />
        </div>

        <button type="button" className="btn ghost">
          <Icon name="logout" size={18} /> Sign out
        </button>
      </div>
    </div>
  );
}

function Row({
  icon,
  label,
  right,
}: {
  icon: string;
  label: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="list-row">
      <span className="row-icon">
        <Icon name={icon} size={18} />
      </span>
      <span className="list-label">{label}</span>
      {right ?? <Icon name="right" size={18} className="muted" />}
    </div>
  );
}
