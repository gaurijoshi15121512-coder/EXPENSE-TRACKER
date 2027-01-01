import { useState } from "react";
import API from "../services/api";
import { Page, Section, Stats, Trend, money, months, today, total, useData } from "./shared";

export default function Goals() {
  const { goals, savings, status, run, remove } = useData();
  const [goal, setGoal] = useState({ name: "", target_amount: "", target_date: "" });
  const [entry, setEntry] = useState({ amount: "", note: "", date: today, goal_id: "" });
  const savedFor = (id) => total(savings.filter((x) => x.goal_id === id));
  const target = goals.reduce((t, g) => t + Number(g.target_amount), 0);

  const addGoal = async (e) => {
    e.preventDefault();
    if (await run(() => API.post("/goals", { ...goal, target_amount: Number(goal.target_amount) })))
      setGoal({ name: "", target_amount: "", target_date: "" });
  };
  const addSaving = async (e) => {
    e.preventDefault();
    if (await run(() => API.post("/savings", { ...entry, amount: Number(entry.amount) })))
      setEntry({ amount: "", note: "", date: today, goal_id: "" });
  };

  return (
    <Page accent="#fbbf24" eyebrow="Goals and savings" title="Give your money a purpose." status={status}
      intro="Set a target, log what you put aside and see how much you need each month to get there on time.">
      <Stats items={[
        ["Total saved", money(total(savings)), `${savings.length} entries`],
        ["Goal targets", money(target), `${goals.length} goals`],
        ["Saved for goals", money(goals.reduce((t, g) => t + savedFor(g._id), 0)), "Linked to a goal"],
      ]} />
      <Section title="Your goals" text="Progress counts the savings you linked to each goal.">
        <form className="x-card x-form" onSubmit={addGoal}>
          <input placeholder="Goal name" required value={goal.name} onChange={(e) => setGoal({ ...goal, name: e.target.value })} />
          <input type="number" min="1" placeholder="Target (AED)" required value={goal.target_amount} onChange={(e) => setGoal({ ...goal, target_amount: e.target.value })} />
          <input type="date" aria-label="Target date" min={today} required value={goal.target_date} onChange={(e) => setGoal({ ...goal, target_date: e.target.value })} />
          <button>Create goal</button>
        </form>
        <div className="x-grid">
          {goals.map((g) => {
            const done = savedFor(g._id);
            const left = Math.max(g.target_amount - done, 0);
            const end = new Date(g.target_date);
            const count = Math.max(1, (end.getFullYear() - new Date().getFullYear()) * 12 + end.getMonth() - new Date().getMonth());
            return (
              <div className="x-card" key={g._id}>
                <p>{g.name}</p><b>{Math.min(100, Math.round((done / g.target_amount) * 100))}%</b>
                <progress max={g.target_amount} value={done} />
                <small>{money(done)} of {money(g.target_amount)} by {g.target_date}</small>
                <small>{!left ? "Goal reached." : g.target_date < today ? `Date passed with ${money(left)} to go.` : `Save about ${money(left / count)} a month.`}</small>
                <button className="x-ghost" onClick={() => remove(`/goals/${g._id}`, g.name)}>Delete</button>
              </div>
            );
          })}
        </div>
      </Section>
      <Section title="Log savings" text="Record money you have set aside, for a goal or in general.">
        <form className="x-card x-form" onSubmit={addSaving}>
          <input type="number" min="0.01" step="0.01" placeholder="Amount (AED)" required value={entry.amount} onChange={(e) => setEntry({ ...entry, amount: e.target.value })} />
          <input placeholder="Note" required value={entry.note} onChange={(e) => setEntry({ ...entry, note: e.target.value })} />
          <input type="date" aria-label="Date" required value={entry.date} onChange={(e) => setEntry({ ...entry, date: e.target.value })} />
          <select aria-label="Goal" value={entry.goal_id} onChange={(e) => setEntry({ ...entry, goal_id: e.target.value })}>
            <option value="">General savings</option>
            {goals.map((g) => <option key={g._id} value={g._id}>{g.name}</option>)}
          </select>
          <button>Add savings</button>
        </form>
      </Section>
      <Section title="Savings trend" text="How much you set aside in each of the last six months.">
        <Trend data={months({ Savings: savings })} colors={{ Savings: "#fbbf24" }} />
      </Section>
      <Section title="Savings tally" text="Every entry, newest first.">
        <div className="x-card">
          <ul>
            {[...savings].sort((a, b) => b.date.localeCompare(a.date)).map((x) => (
              <li key={x._id}>{x.date} · {x.note}<b>{money(x.amount)}</b><button className="x-ghost" onClick={() => remove(`/savings/${x._id}`, x.note)}>Delete</button></li>
            ))}
          </ul>
          {!savings.length && <p>No savings logged yet.</p>}
        </div>
      </Section>
    </Page>
  );
}
