import { Cable, ArrowRightLeft, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Cable,
    title: "Connect",
    description:
      "Plug both phones into your Windows PC and follow the on-screen prompts.",
  },
  {
    icon: ArrowRightLeft,
    title: "Transfer",
    description:
      "Click Start Transfer. Your chats move directly from phone to phone.",
  },
  {
    icon: CheckCircle2,
    title: "Verify",
    description:
      "Open WhatsApp on your new phone and check your chats.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <h2 className="text-center text-3xl font-bold text-ink">
          How it works
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-cyan to-brand-blue text-white">
                  <step.icon size={24} />
                </span>
                <span className="text-sm font-semibold text-muted">
                  Step {index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-base text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
