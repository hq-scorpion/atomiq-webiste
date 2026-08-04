import Shot from "../website/shot";

export default function NotebookSection() {
  return (
    <section className="section spotlight" id="notebook">
      <div className="wrap">
        <div className="spotlight__head">
          <span className="eyebrow">Notebook</span>
          <h2>Keep the whole investigation, not the last query.</h2>
          <p>
            Most clients give you one editor and one result pane, so the six
            queries it took to find the answer are gone by the time you find
            it. A notebook keeps every step — runnable, in order, with its
            own output.
          </p>
        </div>

        <div className="spotlight__points">
          <div className="spotlight__point">
            <span className="n">01</span>
            <h3>Every cell keeps its own result</h3>
            <p>
              Run one, run them all. Nothing overwrites the output of the
              step before it.
            </p>
          </div>
          <div className="spotlight__point">
            <span className="n">02</span>
            <h3>
              It&apos;s still a <code>.sql</code> file
            </h3>
            <p>
              Cells are separated by a <code>-- %%</code> comment. Commit it,
              diff it, open it in vim — no proprietary format to be locked
              into.
            </p>
          </div>
          <div className="spotlight__point">
            <span className="n">03</span>
            <h3>Run-all stops at the first error</h3>
            <p>
              A failed migration step never silently runs the ones that
              depended on it.
            </p>
          </div>
        </div>

        <div className="shot-frame">
          <Shot
            name="notebook-wide"
            width={1440}
            height={900}
            alt="The AtomIQ Notebook: three independently runnable SQL cells, each with its own result grid underneath, beside the database explorer."
          />
        </div>
      </div>
    </section>
  );
}
