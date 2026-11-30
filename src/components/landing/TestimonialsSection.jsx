import { ShieldCheck, Trophy } from 'lucide-react';
import { ILLUSTRATIVE_TESTIMONIALS } from '../../data/landingData';

function TestimonialsSection() {
  return (
    <section
      className="border-y border-indigo-100/80 bg-gradient-to-b from-purple-50/50 via-white to-teal-50/40 py-14 sm:py-20"
      aria-labelledby="dx-testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-bold text-indigo-800">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" />
            Sample Progress Showcase · Illustrative Prototype Content
          </span>
          <h2
            id="dx-testimonials-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-4xl"
          >
            How Indian Learners Progress Across Worlds
          </h2>
          <p className="mt-3 text-base text-slate-600">
            These clearly labelled <strong>sample stories</strong> illustrate
            student and parent journeys in this frontend prototype.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ILLUSTRATIVE_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-indigo-100 bg-white p-6 shadow-md shadow-indigo-900/5"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-800">
                    {item.env}
                  </span>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-[11px] font-bold text-amber-950">
                    Sample Content
                  </span>
                </div>

                <div className="mb-3 inline-flex items-center gap-1.5 rounded-xl bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800">
                  <Trophy className="h-3.5 w-3.5 text-teal-600" />
                  <span className="dx-tabular">{item.metric}</span>
                </div>

                <blockquote className="text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-teal-500 font-heading text-sm font-bold text-white"
                >
                  {item.name.charAt(0)}
                </span>
                <div>
                  <strong className="block font-heading text-sm font-bold text-indigo-950">
                    {item.name}
                  </strong>
                  <span className="block text-xs text-slate-500">{item.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
