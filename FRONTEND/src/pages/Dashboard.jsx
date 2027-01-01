import { Link } from "react-router-dom";
import { Breakdown, Page, Section, Stats, Trend, groups, inMonth, money, months, total, useData } from "./shared";

export default function Dashboard() {
  const { expenses, income, savings, goals, status } = useData();
  const earned = total(inMonth(income));
  const spent = total(inMonth(expenses));
  const saved = total(inMonth(savings));
  const top = groups(inMonth(expenses), "category")[0];
  const recent = [
    ...income.map((x) => ({ ...x, label: x.source, sign: "+" })),
    ...expenses.map((x) => ({ ...x, label: x.description, sign: "−" })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  return (
    <Page accent="#a78bfa" eyebrow="Overview" status={status}
      title={`Welcome back, ${localStorage.getItem("userName") || "there"}.`}
      intro="Your whole financial picture: what came in, what went out, what you set aside and what is left.">
      <Stats items={[
        ["Balance", money(total(income) - total(expenses) - total(savings)), "Income minus spending and savings"],
        ["Income this month", money(earned), `${inMonth(income).length} entries`],
        ["Spent this month", money(spent), `${inMonth(expenses).length} entries`],
        ["Savings rate", earned ? `${Math.round((saved / earned) * 100)}%` : "—", `${money(saved)} saved this month`],
      ]} />
      <Section title="This month in words" text="A plain reading of your numbers.">
        <div className="x-card">
          <p>{top ? `Your biggest category is ${top.name} at ${money(top.value)}.` : "No spending recorded yet this month."}</p>
          <p>{earned ? `You have spent ${Math.round((spent / earned) * 100)}% of this month’s income.` : "Add this month’s income to see how much of it you have used."}</p>
          <p>{goals.length ? `You are working towards ${goals.length} goal(s).` : "Set a goal to give your savings a purpose."}</p>
        </div>
      </Section>
      <Section title="Money flow" text="Income, expenses and savings over the last six months.">
        <Trend data={months({ Income: income, Expenses: expenses, Savings: savings })} colors={{ Income: "#4ade80", Expenses: "#fb7185", Savings: "#a78bfa" }} />
      </Section>
      <Section title="Where it went" text="All your spending by category.">
        <Breakdown data={groups(expenses, "category")} empty="No expenses yet." />
      </Section>
      <Section title="Recent activity" text="Your six latest records.">
        <div className="x-card">
          <ul>{recent.map((x) => <li key={x._id}>{x.date} · {x.label}<b>{x.sign} {money(x.amount)}</b></li>)}</ul>
          {!recent.length && <p>Nothing yet.</p>}
          <Link className="x-button" to="/income">Add income</Link> <Link className="x-button" to="/expenses">Add expense</Link>
        </div>
      </Section>
    </Page>
  );
}
