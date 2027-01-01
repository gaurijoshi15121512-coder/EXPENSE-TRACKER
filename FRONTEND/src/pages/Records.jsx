import { useState } from "react";
import API from "../services/api";
import { Breakdown, Page, Section, Stats, Trend, inMonth, money, months, today, total, useData, groups } from "./shared";

const categories = ["Food", "Transport", "Shopping", "Education", "Rent", "Health", "Entertainment", "Other"];
const pages = {
  income: {
    accent: "#4ade80", name: "Income", field: "source", group: "source", eyebrow: "Money coming in",
    title: "Every dirham you earn, in one place.",
    intro: "Record salary, allowance, freelance work and gifts. Keeping income separate shows what you really have to plan with.",
    share: "Which sources you depend on most. Use the same source name each time so entries group together.",
  },
  expenses: {
    accent: "#fb7185", name: "Expenses", field: "description", group: "category", eyebrow: "Money going out",
    title: "See exactly where it goes.",
    intro: "Log each purchase with a category and date. Small daily spends are the ones that add up unnoticed.",
    share: "The categories taking the biggest share. Start with the largest one when you want to cut back.",
  },
};

export default function Records({ type }) {
  const page = pages[type];
  const data = useData();
  const list = data[type];
  const blank = { amount: "", [page.field]: "", date: today, ...(type === "expenses" && { category: "Food" }) };
  const [form, setForm] = useState(blank);
  const [search, setSearch] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    const { _id, ...body } = form;
    body.amount = Number(body.amount);
    if (await data.run(() => (_id ? API.put(`/${type}/${_id}`, body) : API.post(`/${type}`, body)))) setForm(blank);
  };

  const now = total(inMonth(list));
  const before = total(inMonth(list, 1));
  const rows = list
    .filter((x) => `${x[page.field]} ${x.category || ""} ${x.date}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Page key={type} {...page} status={data.status}>
      <Stats items={[
        ["All time", money(total(list)), `${list.length} entries`],
        ["This month", money(now), `Last month ${money(before)}`],
        ["Average entry", money(list.length ? total(list) / list.length : 0), "Across all records"],
        ["Largest", money(Math.max(0, ...list.map((x) => x.amount))), "Single entry"],
      ]} />
      <Section title={form._id ? "Edit entry" : `Add ${page.name.toLowerCase()}`} text="Amount, a short description and the date are all you need.">
        <form className="x-card x-form" onSubmit={save}>
          <input type="number" min="0.01" step="0.01" placeholder="Amount (AED)" required value={form.amount} onChange={set("amount")} />
          {type === "expenses" && (
            <select aria-label="Category" value={form.category} onChange={set("category")}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
          <input placeholder={type === "income" ? "Source, e.g. Salary" : "Description"} required value={form[page.field]} onChange={set(page.field)} />
          <input type="date" aria-label="Date" required value={form.date} onChange={set("date")} />
          <button>{form._id ? "Save changes" : "Add"}</button>
          {form._id && <button type="button" className="x-ghost" onClick={() => setForm(blank)}>Cancel</button>}
        </form>
      </Section>
      <Section title="Six month trend" text={now > before ? `This month is ${money(now - before)} higher than last month.` : `This month is ${money(before - now)} lower than or level with last month.`}>
        <Trend data={months({ [page.name]: list })} colors={{ [page.name]: page.accent }} />
      </Section>
      <Section title="Breakdown" text={page.share}>
        <Breakdown data={groups(list, page.group)} empty="Add your first entry to see the breakdown." />
      </Section>
      <Section title="Tally" text="Every record, newest first. Search by name, category or date.">
        <div className="x-card x-scroll">
          <input type="search" placeholder="Search records" value={search} onChange={(e) => setSearch(e.target.value)} />
          <table>
            <thead><tr><th>Date</th><th>Details</th><th>Amount</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x._id}>
                  <td>{x.date}</td>
                  <td>{x[page.field]}{x.category && <small> · {x.category}</small>}</td>
                  <td className="x-accent">{money(x.amount)}</td>
                  <td>
                    <button className="x-ghost" onClick={() => { const { email, ...entry } = x; setForm(entry); }}>Edit</button>
                    <button className="x-ghost" onClick={() => data.remove(`/${type}/${x._id}`, x[page.field])}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr><td colSpan="2">Total shown</td><td colSpan="2">{money(total(rows))}</td></tr></tfoot>
          </table>
        </div>
      </Section>
    </Page>
  );
}
