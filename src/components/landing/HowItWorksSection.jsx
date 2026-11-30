import { motion } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../../data/landingData';

const STEP_GRADIENTS = [
  'from-indigo-600 to-purple-600',
  'from-teal-600 to-cyan-500',
  'from-amber-400 to-orange-500',
  'from-rose-500 to-pink-500',
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-yellow-100 px-3.5 py-1 font-heading text-xs font-bold text-amber-950">
            Simple 4-Step Loop
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-4xl">
            How DEXTRO Turns Study Time Into Momentum
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Clear milestones keep younger students excited and older board
            aspirants focused.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col rounded-3xl border border-indigo-100 bg-white p-6 shadow-md shadow-indigo-900/5"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span
                  className={`dx-tabular inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${STEP_GRADIENTS[idx]} font-heading text-base font-extrabold text-white shadow-md`}
                >
                  {item.step}
                </span>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-800">
                  {item.highlight}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-indigo-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorksSection;
