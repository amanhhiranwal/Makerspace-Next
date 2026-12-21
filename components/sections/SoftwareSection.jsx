import { cx } from "@/lib/cx";
import SectionHeading from "@/components/ui/SectionHeading";
import { softwareRows } from "@/data/software";

import "@/styles/software-sec.css"

/** "Industry Grade Software" — tool icons grouped by category. */
export default function SoftwareSection({
  title = "Industry Grade Software",
  subtitle = "Future-ready Software Skills",
  inner = false,
  rows = softwareRows,
}) {
  return (
    <section className="industry-section content-section">
      <div className="col-10 p-0">
        <div className="misson-wrapper section-wrapper ">
          <SectionHeading title={title} subtitle={subtitle} inner={inner} className="text-center" />
        </div>
        <div className="software-grid d-flex">
          <div className="col-12 px-0">
            {rows.map((row, i) => (
              <div key={i} className={cx("row g-4", i < rows.length - 1 && "mb-4")}>
                {row.map((cat) => (
                  <div key={cat.title} className={cat.width}>
                    <div className="software-category h-100">
                      <h3>{cat.title}</h3>
                      <div className="icons-container">
                        {cat.tools.map((tool) => (
                          <div key={tool.name} className="icon-item">
                            <img src={tool.icon} alt={tool.name} />{" "}
                            <span className="icon-label">{tool.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
