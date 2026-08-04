import Shot from "../website/shot";

export default function EnginesSection() {
  return (
    <section className="section section--alt">
      <div className="wrap">
        <div className="section__head" style={{ maxWidth: 720 }}>
          <span className="eyebrow">Four engines, one list</span>
          <h2>Your Postgres box and your legacy Oracle box, side by side.</h2>
          <p>
            Every connection is a saved profile tagged with its environment.
            The engine is a detail of the profile — the workbench above it
            doesn&apos;t change.
          </p>
        </div>

        <div className="engines" style={{ marginBottom: 34 }}>
          <span className="engine">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/postgres.png" alt="" />
            PostgreSQL
          </span>
          <span className="engine">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/mysql.png" alt="" />
            MySQL
          </span>
          <span className="engine">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/MSSQL.png" alt="" />
            SQL&nbsp;Server
          </span>
          <span className="engine">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/oracle.png" alt="" />
            Oracle
          </span>
        </div>

        <div className="shot-frame">
          <Shot
            name="connect"
            width={1440}
            height={900}
            alt="The AtomIQ connect screen showing saved connection profiles for PostgreSQL, Oracle, SQL Server and MySQL, each tagged with its environment."
          />
        </div>
      </div>
    </section>
  );
}
