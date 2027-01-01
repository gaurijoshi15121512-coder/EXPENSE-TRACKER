import { Link } from "react-router-dom";
import "./Home.css";

// Change these two to match your project
const APP_NAME = "Expense Tracker";
const CUR = "AED";

const weekly = [
  { d: "Mon", v: 62 },
  { d: "Tue", v: 35 },
  { d: "Wed", v: 118 },
  { d: "Thu", v: 48 },
  { d: "Fri", v: 140 },
  { d: "Sat", v: 205 },
  { d: "Sun", v: 74 },
];
const max = Math.max(...weekly.map((w) => w.v));

const recent = [
  { n: "Lunch", c: "Food", a: -18 },
  { n: "Metro card top-up", c: "Transport", a: -50 },
  { n: "Monthly income", c: "Income", a: 1500 },
  { n: "Streaming subscription", c: "Subscriptions", a: -40 },
  { n: "Moved to savings", c: "Savings", a: -300 },
];

const steps = [
  {
    t: "Create your account",
    p: "Sign up with your email and log in. Everything you add is saved to your own account, so your records are there next time you open the site.",
  },
  {
    t: "Add money in and money out",
    p: "Record your salary, allowance or any other income, and each purchase as an expense with a category and a date. It takes a few seconds per entry.",
  },
  {
    t: "Put money aside",
    p: "Log what you save and watch the total grow, so saving stops being something you only think about at the end of the month.",
  },
  {
    t: "Read your dashboard",
    p: "Your balance, spending by category and weekly and monthly charts are worked out from what you entered. Nothing to calculate by hand.",
  },
];

const features = [
  {
    t: "Expenses",
    p: "Add what you spent, which category it belongs to and the date. Edit or delete entries when you get something wrong.",
  },
  {
    t: "Income",
    p: "Keep salary, allowance and any other money coming in separate from spending so your balance is always accurate.",
  },
  {
    t: "Savings",
    p: "Track the money you set aside, so you can see how much you have actually saved rather than guessing.",
  },
  {
    t: "Dashboard",
    p: "One page with your balance, total income, total spending and recent activity as soon as you log in.",
  },
  {
    t: "Graphs",
    p: "Charts show which categories take most of your money and how your spending changes over time.",
  },
  {
    t: "Weekly and monthly analytics",
    p: "Compare this week with last week, or this month with the one before, and spot the days and habits that cost you the most.",
  },
];

const tracked = [
  "Food and groceries",
  "Transport",
  "Bills and subscriptions",
  "Shopping",
  "Salary, allowance and other income",
  "Savings for a goal",
];

const faqs = [
  {
    q: "Who is this for?",
    a: "Anyone who wants a simple record of their money. Whether you earn a salary, get an allowance or have a bit of both, you can log what comes in, what goes out and what you set aside.",
  },
  {
    q: "Do I need an account?",
    a: "Yes. You log in so that your income, expenses and savings are stored against you and not mixed up with anyone else's.",
  },
  {
    q: "What can I record?",
    a: "Expenses, income and savings. The dashboard and graphs are built from those three.",
  },
  {
    q: "Can I see how I am doing over time?",
    a: "Yes. The analytics pages group your entries by week and by month so you can compare periods.",
  },
  {
    q: "Is it only for phones or only for laptops?",
    a: "It is a website, so it works in any modern browser on a laptop, tablet or phone.",
  },
];

const help = [
  { q: "My email isn't found", a: "Check the spelling. If you haven't signed up with that address yet, create an account first." },
  { q: "My password is incorrect", a: "Check Caps Lock and try again. After 5 wrong attempts, wait 5 minutes. Password reset isn't available yet." },
  { q: "How do I save towards a goal?", a: "Create the goal on your dashboard, then use Log Savings and pick that goal from the list." },
  { q: "How do I fix a wrong entry?", a: "Use Edit or Delete next to an income or expense. A savings entry can be deleted and added again." },
  { q: "The page can't reach the server", a: "Check your internet connection, wait a moment and try again." },
];

export default function Home({ loginPath = "/login", signupPath = "/register" }) {
  return (
    <div className="home">
      <header className="nav">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          {APP_NAME}
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#everyone">Who it's for</a>
          <a href="#faq">FAQ</a>
          <a href="#help">Help centre</a>
        </nav>
        <div className="nav-actions">
          <Link className="link" to={loginPath}>Log in</Link>
          <Link className="btn btn-light btn-sm" to={signupPath}>Get started</Link>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <h1>
            Take control of
            <span className="dim"> your money.</span>
          </h1>
          <p className="lede">
            Track your expenses, understand your spending, build better saving
            habits and stay on top of your financial goals, all in one place.
          </p>
          <div className="cta-row">
            <Link className="btn btn-light" to={loginPath}>Login <span aria-hidden="true">→</span></Link>
            <Link className="btn btn-dark" to={signupPath}>Get Started <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        {/* PRODUCT PREVIEW */}
        <section className="preview-wrap" aria-label="Preview of the dashboard">
          <div className="preview">
            <div className="preview-bar">
              <span /><span /><span />
              <small>Dashboard · sample data</small>
            </div>
            <div className="preview-body">
              <div className="stats">
                <div className="stat">
                  <small>Income this month</small>
                  <strong>{CUR} 1,800</strong>
                </div>
                <div className="stat">
                  <small>Spent</small>
                  <strong>{CUR} 682</strong>
                </div>
                <div className="stat">
                  <small>Saved</small>
                  <strong className="green">{CUR} 300</strong>
                </div>
              </div>
              <div className="panels">
                <div className="panel">
                  <div className="panel-head">
                    <span>Spending this week</span>
                    <small>{CUR} {weekly.reduce((s, w) => s + w.v, 0)}</small>
                  </div>
                  <div className="bars">
                    {weekly.map((w) => (
                      <div className="bar-col" key={w.d}>
                        <div className="bar" style={{ height: `${(w.v / max) * 100}%` }} />
                        <small>{w.d}</small>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="panel">
                  <div className="panel-head"><span>Recent activity</span></div>
                  <ul className="tx">
                    {recent.map((r) => (
                      <li key={r.n}>
                        <div>
                          <span>{r.n}</span>
                          <small>{r.c}</small>
                        </div>
                        <b className={r.a > 0 ? "green" : ""}>
                          {r.a > 0 ? "+" : "-"}{Math.abs(r.a)}
                        </b>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" id="how">
          <div className="section-head">
            <h2>How it works</h2>
            <p>Four steps from signing up to knowing where your money went.</p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="step-no">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FEATURES */}
        <section className="section" id="features">
          <div className="section-head">
            <h2>What you get</h2>
            <p>The tools you need to understand your money, and nothing you do not.</p>
          </div>
          <dl className="features">
            {features.map((f) => (
              <div key={f.t} className="feature">
                <dt>{f.t}</dt>
                <dd>{f.p}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* WHO IT'S FOR */}
        <section className="section split" id="everyone">
          <div>
            <h2>Made for everyday money</h2>
            <p className="body">
              Most of us lose track of money in small amounts: a coffee here, a
              subscription there. {APP_NAME} is set up for that: quick entries,
              simple categories and charts that show the small things adding up.
            </p>
            <p className="body">
              You do not need any finance background. If you can note down what
              you bought, you can use it.
            </p>
          </div>
          <ul className="tracked">
            {tracked.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="section faq" id="faq">
          <div className="section-head">
            <h2>Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final">
          <h2>Start with this month's spending.</h2>
          <p>Create an account and add your first entry. If you already have one, log in and carry on.</p>
          <div className="cta-row">
            <Link className="btn btn-light" to={signupPath}>Get Started <span aria-hidden="true">→</span></Link>
            <Link className="btn btn-dark" to={loginPath}>Login <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        {/* HELP CENTRE */}
        <section className="section faq" id="help">
          <div className="section-head">
            <h2>Help centre</h2>
            <p>Quick answers for when something doesn't work as expected.</p>
          </div>
          <div className="faq-list">
            {help.map((h) => (
              <details key={h.q}>
                <summary>{h.q}</summary>
                <p>{h.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>{APP_NAME}</span>
        <span>A student project by Gauri Joshi</span>
      </footer>
    </div>
  );
}