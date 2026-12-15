import { cx } from "@/lib/cx";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Tabbed FAQ accordion. Tab switching and open/close are wired by the page's
 * legacy script, which looks for `.faq-tab-btn[data-faq-tab]`, `.faq-accordion#id`
 * and `.faq-question` — keep those hooks if you change the markup.
 *
 * @param {{id: string, label?: string, items: {question: string, answer: React.ReactNode}[]}[]} tabs
 * @param {boolean} showTabs  render the tab buttons (Kaushal shows only the first tab)
 * @param {string} columnClassName  width of the content column
 */
export default function FaqSection({
  tabs,
  title = "Frequently Asked Questions",
  subtitle = "Quick answers, clear guidance",
  showTabs = true,
  className,
  columnClassName = "col-10",
}) {
  return (
    <section className={cx("faq-section container-fluid row bg-white ", className)}>
      <SectionHeading
        title={title}
        subtitle={subtitle}
        className="mb-2 mb-md-5"
        titleClassName="montserrat text-center"
        subtitleClassName="montserrat text-center"
      />
      <div className={cx(" navbar-alignment",columnClassName, "p-0")}>
        {showTabs && (
          <div className="d-flex justify-content-center mb-4 flex-wrap gap-2 ">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                type="button"
                className={cx("faq-tab-btn", i === 0 && "active")}
                data-faq-tab={tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
        <div className="faq-tab-content">
          {tabs.map((tab, i) => (
            <div key={tab.id} className={cx("faq-accordion", i === 0 && "active")} id={tab.id}>
              {tab.items.map((item) => (
                <div key={item.question} className="faq-item">
                  <button type="button" className="faq-question">
                    {item.question}
                    <span className="faq-plus">+</span>
                  </button>
                  <div className="faq-answer">{item.answer}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
