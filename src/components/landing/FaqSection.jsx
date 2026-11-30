import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/landingData';

function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-indigo-100/80 bg-white/75 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-bold text-indigo-800">
            Questions &amp; Answers
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Everything to know about DEXTRO’s three worlds, ethical gamification,
            and v1 frontend prototype scope.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? 'border-indigo-300 shadow-lg shadow-indigo-900/5'
                    : 'border-slate-200'
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-indigo-950 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-indigo-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
