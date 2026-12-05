import React from "react";
import { MessageSquare, Layers, Code2, Rocket } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Free Discovery Call",
    desc: "Share your idea via WhatsApp, Telegram, or Live Chat. We map out features, tech stack, and fixed timeline.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "UI/UX & Architecture",
    desc: "We design clean wireframes and scalable database structures with milestone approvals before coding.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Agile Engineering",
    desc: "Clean, modular MERN or mobile code built with live staging links so you track progress daily.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Cloud Launch & Care",
    desc: "Full deployment to your cloud/domain with 100% source ownership and free post-launch support.",
    icon: Rocket,
  },
];

export default function ServiceWorkflowSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-2xs space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Transparent Delivery Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 pt-1">
            How We Build & Deliver Your Project
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            A proven 4-step international engineering workflow with zero hidden costs and guaranteed milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-primary flex items-center justify-center shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-black text-slate-300 font-mono">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="text-sm font-black text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

}
