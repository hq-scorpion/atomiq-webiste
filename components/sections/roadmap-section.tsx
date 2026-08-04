import { APP_VERSION } from "@/lib/downloads";

type State = "shipped" | "building" | "planned";

const ITEMS: {
  state: State;
  ver: string;
  chip: string;
  title: string;
  body: string;
}[] = [
  {
    state: "shipped",
    ver: `v${APP_VERSION}`,
    chip: "Shipped",
    title: "Everything above this line",
    body: "Four engines in one workbench — notebook, ER diagram, structure view, schema compare, import and export, with the full guardrail set on by default.",
  },
  {
    state: "building",
    ver: "next",
    chip: "In development",
    title: "AI data seeding",
    body: "Realistic synthetic rows from a plain-English prompt, inserted in FK-safe order. The interface ships today; the generation backend isn't wired up yet.",
  },
  {
    state: "planned",
    ver: "later",
    chip: "Planned",
    title: "SSL connection options",
    body: "Certificate and TLS mode per profile, for managed databases that require it.",
  },
  {
    state: "planned",
    ver: "later",
    chip: "Planned",
    title: "Cross-connection compare",
    body: "Diff staging against production. Today's compare works within one connection.",
  },
];

export default function RoadmapSection() {
  return (
    <section className="section section--alt" id="roadmap">
      <div className="wrap">
        <div className="section__head">
          <span className="eyebrow">Roadmap</span>
          <h2>Being built next.</h2>
          <p>
            Listed separately because these aren&apos;t finished — that&apos;s
            the whole point of the section.
          </p>
        </div>

        <div className="rm">
          {ITEMS.map((item, i) => (
            <div
              className="rm__item"
              key={item.title}
              data-state={item.state}
              // The rail goes dashed as soon as what follows is unbuilt.
              data-line={ITEMS[i + 1]?.state === "planned" ? "dashed" : "solid"}
            >
              <span className="rm__node" aria-hidden="true">
                <i />
              </span>

              <div className="rm__content">
                <div className="rm__meta">
                  <span className="rm__ver">{item.ver}</span>
                  <span className={`rm__chip rm__chip--${item.state}`}>
                    {item.chip}
                  </span>
                </div>
                <h3 className="rm__t">{item.title}</h3>
                <p className="rm__b">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
