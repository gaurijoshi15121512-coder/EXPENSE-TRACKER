import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, NavLink, useNavigate } from "react-router-dom";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import API from "../services/api";
import "./app.css";

export const money = (n) => `AED ${Number(n).toLocaleString("en", { maximumFractionDigits: 2 })}`;
export const total = (list) => list.reduce((t, x) => t + Number(x.amount), 0);
const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const today = key(new Date());
const monthBack = (n) => new Date(new Date().getFullYear(), new Date().getMonth() - n, 1);
export const inMonth = (list, n = 0) => list.filter((x) => x.date.startsWith(key(monthBack(n)).slice(0, 7)));
export const months = (series) => [5, 4, 3, 2, 1, 0].map((n) => ({
  name: monthBack(n).toLocaleString("en", { month: "short" }),
  ...Object.fromEntries(Object.entries(series).map(([label, list]) => [label, total(inMonth(list, n))])),
}));
export const groups = (list, field) =>
  Object.entries(list.reduce((t, x) => ({ ...t, [x[field]]: (t[x[field]] || 0) + Number(x.amount) }), {}))
    .map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

export function useData() {
  const [data, setData] = useState({ expenses: [], income: [], savings: [], goals: [] });
  const [status, setStatus] = useState("Loading your records…");
  const load = useCallback(async () => {
    const names = ["expenses", "income", "savings", "goals"];
    const results = await Promise.all(names.map((n) => API.get(`/${n}`)));
    setData(Object.fromEntries(names.map((n, i) => [n, results[i].data])));
  }, []);
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    load().then(() => setStatus("")).catch(() => setStatus("We couldn’t load your records. Check that the backend and database are running."));
  }, [load]);
  const run = async (request) => {
    try {
      await request();
      await load();
      setStatus("Saved.");
      return true;
    } catch {
      setStatus("That didn’t work. Check your entry and try again.");
      return false;
    }
  };
  const remove = (path, label) => window.confirm(`Delete “${label}”?`) && run(() => API.delete(path));
  return { ...data, status, run, remove };
}

export const Stats = ({ items }) => (
  <div className="x-grid">
    {items.map(([label, value, note]) => (
      <div className="x-card" key={label}><p>{label}</p><b>{value}</b><small>{note}</small></div>
    ))}
  </div>
);

export const Section = ({ title, text, children }) => (
  <section className="x-section"><h2>{title}</h2><p>{text}</p>{children}</section>
);

export const Trend = ({ data, colors }) => (
  <div className="x-card">
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#77777f" />
        <YAxis stroke="#77777f" />
        <Tooltip cursor={{ fill: "#ffffff0d" }} contentStyle={{ background: "#141416", border: "1px solid #2a2a2e" }} formatter={money} />
        {Object.entries(colors).map(([k, c]) => <Bar key={k} dataKey={k} fill={c} radius={[6, 6, 0, 0]} />)}
      </BarChart>
    </ResponsiveContainer>
    <div className="x-legend">{Object.entries(colors).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}</div>
  </div>
);

export const Breakdown = ({ data, empty }) => {
  const sum = data.reduce((t, x) => t + x.value, 0);
  const color = (i) => `color-mix(in srgb, var(--accent) ${Math.max(100 - i * 15, 25)}%, #222)`;
  if (!data.length) return <div className="x-card"><p>{empty}</p></div>;
  return (
    <div className="x-card x-split">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={65} outerRadius={100} stroke="none" isAnimationActive={false}>
            {data.map((x, i) => <Cell key={x.name} style={{ fill: color(i) }} />)}
          </Pie>
          <Tooltip formatter={money} />
        </PieChart>
      </ResponsiveContainer>
      <ul>
        {data.map((x, i) => (
          <li key={x.name}><i style={{ background: color(i) }} />{x.name}<b>{money(x.value)} · {Math.round((x.value / sum) * 100)}%</b></li>
        ))}
      </ul>
    </div>
  );
};

const help = [
  ["How do I add a record?", "Open Income, Expenses or Goals, fill in the form and press the button. Totals and charts update at once."],
  ["How do I fix a mistake?", "Press Edit on an income or expense, change it in the form and save. Savings entries can be deleted and added again."],
  ["How is my balance worked out?", "All income, minus all expenses, minus everything you have logged as savings."],
  ["Why is a chart empty?", "Charts only show what you have entered. Check the dates on your records."],
  ["Nothing is loading", "Make sure the backend is running and your current network is allowed in MongoDB Atlas."],
];

export function Page({ accent, eyebrow, title, intro, status, children }) {
  const navigate = useNavigate();
  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;
  const logout = async () => {
    await API.post("/logout").catch(() => {});
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    navigate("/login");
  };
  return (
    <div className="x-app" style={{ "--accent": accent }}>
      <nav className="x-nav">
        <Link to="/">◈ Expense Tracker</Link>
        <div>
          <NavLink to="/dashboard">Overview</NavLink><NavLink to="/income">Income</NavLink>
          <NavLink to="/expenses">Expenses</NavLink><NavLink to="/goals">Goals</NavLink><a href="#help">Help</a>
        </div>
        <button className="x-ghost" onClick={logout}>Log out</button>
      </nav>
      <main>
        <header className="x-hero"><span>{eyebrow}</span><h1>{title}</h1><p>{intro}</p></header>
        {status && <p className="x-status" role="status">{status}</p>}
        {children}
        <section className="x-section" id="help">
          <h2>Help desk</h2><p>Quick answers while you work.</p>
          {help.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      </main>
      <footer>Expense Tracker · A student project by Gauri Joshi</footer>
    </div>
  );
}
