import Shot from "../website/shot";

const REST = [
  {
    k: "Run Query",
    t: "Run the statement at your cursor",
    d: "Not the file, not a selection — the one statement your caret sits in, found by scanning past semicolons inside strings and comments.",
  },
  {
    k: "Schema Compare",
    t: "Diff two tables to the line",
    d: "Columns, indexes and an LCS diff of the real DDL. A key that now points somewhere else reads as modified, not identical.",
  },
  {
    k: "Import / Export",
    t: "Per-statement import results",
    d: "A dump you can read, and an import that tells you which statement failed and why — with stop-on-first-error when you want it.",
  },
  {
    k: "History",
    t: "Every run is recorded",
    d: "Rows, duration and errors, scoped per connection, re-openable in a new tab. Repeats of the same query collapse into one entry.",
  },
  {
    k: "Explorer",
    t: "Click an identifier, get it typed",
    d: "The schema tree drops table, column and index names straight into the editor at your cursor.",
  },
  {
    k: "Session",
    t: "Reopens exactly as you left it",
    d: "Tabs, notebook cells, selected table and panel widths — restored per connection, so profiles never bleed into each other.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <div className="section__head">
          <span className="eyebrow">Features</span>
          <h2>Built around what you actually do all day.</h2>
        </div>

        {/* Preview */}
        <div className="feature">
          <div className="feature__text">
            <span className="eyebrow">Preview Data</span>
            <h3>
              Filters that become a <code>WHERE</code> clause.
            </h3>
            <p>
              Search and per-column filters are compiled into a
              parameterised query and run on the server. You&apos;re
              filtering the table, not the hundred rows that happened to
              load.
            </p>
            <ul className="ticks">
              <li>
                Column names are checked against the real schema; values are
                bound, never concatenated
              </li>
              <li>
                <b>
                  Pagination skips the <code>COUNT</code>
                </b>{" "}
                once the total is known, so page 2 doesn&apos;t rescan the
                table
              </li>
              <li>
                Columns named like <code>password</code> or{" "}
                <code>token</code> arrive masked
              </li>
            </ul>
          </div>
          <div className="panel">
            <Shot
              name="preview"
              width={1400}
              height={908}
              alt="The AtomIQ Preview Data view: a paginated, filterable grid of the customers table."
            />
          </div>
        </div>

        {/* ER */}
        <div className="feature feature--flip">
          <div className="feature__text">
            <span className="eyebrow">ER Diagram</span>
            <h3>Read from your foreign keys, not a config file.</h3>
            <p>
              The diagram is built from the live connection&apos;s key
              metadata, so there&apos;s nothing to define and nothing to
              keep in sync. It&apos;s right by construction, or your
              constraints are missing.
            </p>
            <ul className="ticks">
              <li>
                Click a table to isolate its relationships and fade the rest
              </li>
              <li>
                Scope it to the whole database or one table&apos;s
                neighbourhood
              </li>
              <li>
                <b>Right-click any table</b> for a dialect-correct SELECT,
                INSERT, UPDATE, DELETE or JOIN
              </li>
            </ul>
          </div>
          <div className="panel">
            <Shot
              name="er-diagram"
              width={1400}
              height={1067}
              alt="The AtomIQ ER diagram: ten tables laid out as draggable nodes with labelled foreign-key edges between them."
            />
          </div>
        </div>

        {/* Structure */}
        <div className="feature">
          <div className="feature__text">
            <span className="eyebrow">Structure</span>
            <h3>Everything about a table on one screen.</h3>
            <p>
              Columns, keys, indexes, the generated <code>CREATE TABLE</code>
              , and the first rows — so you stop alt-tabbing between a
              schema browser and a query tab to answer one question.
            </p>
            <ul className="ticks">
              <li>
                Dependency counts double as links into the relationship view
              </li>
              <li>
                <b>DDL is generated from JDBC metadata</b>, so it reads the
                same on all four engines
              </li>
              <li>Jump straight from here into Run Query or the data browser</li>
            </ul>
          </div>
          <div className="panel">
            <Shot
              name="structure"
              width={1400}
              height={945}
              alt="The AtomIQ Structure view: column list with types and keys, indexes, generated DDL and a live data sample."
            />
          </div>
        </div>

        {/* The rest as a numbered index — rules and typography rather than
            another grid of boxes. */}
        <div className="idx" style={{ marginTop: 72 }}>
          {REST.map((item, i) => (
            <div className="idx__row" key={item.k}>
              <span className="idx__n">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="idx__t">{item.k}</h3>
              <p className="idx__d">
                <b style={{ color: "var(--color-fg)", fontWeight: 600 }}>
                  {item.t}.
                </b>{" "}
                {item.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
