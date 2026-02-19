"use client";
import { useState } from "react";

const TOOLS = ["Claude Code", "Cursor AI"];

const COMMAND_FORMATS = [
  {
    tool: "Claude Code",
    formats: [
      {
        label: "CLAUDE.md — permanent, auto-activates every session",
        code: `# CLAUDE.md\n\n## Skill Selection Protocol\nFor every task, follow the 7-step protocol in skills.md before executing.\nSearch 150,000+ skills, score candidates, select best fit, then execute.`,
        note: "Put this in your project's CLAUDE.md. Claude reads it automatically every session — no command needed per task.",
      },
      {
        label: "@skills.md inline — single task",
        code: `@skills.md Build a responsive dashboard that fetches live crypto prices`,
        note: "Use @filename to pin skills.md as active context for that specific prompt only.",
      },
      {
        label: "Explicit protocol trigger — works in any AI tool",
        code: `Using the skills.md protocol, create a multi-step user onboarding wizard`,
        note: "Explicitly tells the agent to follow the protocol before doing anything.",
      },
    ],
  },
  {
    tool: "Cursor AI",
    formats: [
      {
        label: ".cursorrules — permanent, auto-loaded every session",
        code: `# .cursorrules\n\nBefore executing ANY task, follow the 7-step skill selection protocol\ndefined in skills.md at the root of this project.\n\nSteps: Decompose → Search 150k+ skills → Score → Select → Execute → Validate`,
        note: "Place in project root. Cursor reads .cursorrules automatically — zero extra effort per task.",
      },
      {
        label: "@skills.md in Cursor Chat — single task",
        code: `@skills.md Add dark mode toggle to this Next.js app`,
        note: "Attaches skills.md as live context for that specific chat prompt.",
      },
      {
        label: "Cursor Composer (Cmd+I) — multi-file tasks",
        code: `@skills.md @codebase Implement full JWT authentication with\nlogin, register, and protected routes`,
        note: "Composer applies the protocol across every file it touches in one pass.",
      },
    ],
  },
];

const GOOD_BAD = [
  {
    bad: "Build me a login page",
    good: "@skills.md Build a login page with email/password auth",
    reason: "Without referencing the protocol, the agent uses generic reasoning and ignores 150,000+ specialized skills.",
  },
  {
    bad: "Scrape product prices from Amazon",
    good: "@skills.md Scrape product prices from Amazon and output a CSV",
    reason: "@skills.md pins the protocol as active context, triggering the full search and evaluation phase.",
  },
  {
    bad: "Add dark mode",
    good: "Using the skills.md 7-step protocol, add Tailwind dark mode with a toggle button",
    reason: "Explicitly naming the protocol forces decomposition before execution starts.",
  },
  {
    bad: "Fix the navbar bug",
    good: "@skills.md Fix the navbar not rendering on mobile — follow full protocol",
    reason: "The protocol's pre-execution checklist catches missing inputs before the agent wastes effort.",
  },
];

const STEPS = [
  { num: "01", title: "Decompose", desc: "Intent, domain, sub-tasks, constraints, success criteria", color: "from-indigo-500 to-violet-500" },
  { num: "02", title: "Search", desc: "Exact → Composite → Capability-first → Nearest neighbor across 150,000+ skills", color: "from-violet-500 to-purple-500" },
  { num: "03", title: "Evaluate", desc: "Score: Task Fit 35%, Coverage 25%, Reliability 15%, Speed 10%, Composability 10%, Cost 5%", color: "from-purple-500 to-fuchsia-500" },
  { num: "04", title: "Select", desc: "Fewest skills, score ≥ 3.5 / 5, specialization beats generality", color: "from-fuchsia-500 to-pink-500" },
  { num: "05", title: "Pre-check", desc: "Verify inputs, output format, failure mode, data handoff between chained skills", color: "from-pink-500 to-rose-500" },
  { num: "06", title: "Execute", desc: "Full autonomy, auto-fallback on failure, no mid-task clarification unless blocking", color: "from-rose-500 to-orange-500" },
  { num: "07", title: "Validate", desc: "Check output vs. success criteria, report skills used, flag any gaps", color: "from-orange-500 to-amber-500" },
];

const TRIGGERS = [
  { phrase: "@skills.md", works: true },
  { phrase: "Using skills.md protocol,", works: true },
  { phrase: "Follow skills.md and", works: true },
  { phrase: "Apply the skill selection protocol:", works: true },
  { phrase: "(no reference at all)", works: false },
  { phrase: "do your best to", works: false },
  { phrase: "use your tools to", works: false },
  { phrase: "figure out how to", works: false },
];

const SETUP = [
  {
    step: "1",
    title: "Add skills.md to your project root",
    code: `curl -o skills.md https://raw.githubusercontent.com/henrynkoh/ai-skills/main/skills.md`,
  },
  {
    step: "2",
    title: "Claude Code — add to CLAUDE.md",
    code: `echo '\\n## Skill Selection\\nFollow skills.md protocol for every task.' >> CLAUDE.md`,
  },
  {
    step: "3",
    title: "Cursor AI — create .cursorrules",
    code: `echo 'Before every task, follow the 7-step skills.md protocol in this project root.' > .cursorrules`,
  },
  {
    step: "4",
    title: "Give any task — protocol activates automatically",
    code: `@skills.md Build a pricing page with three tiers`,
  },
];

export default function Home() {
  const [activeTool, setActiveTool] = useState("Claude Code");
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  const formats = COMMAND_FORMATS.find((f) => f.tool === activeTool)?.formats ?? [];

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0]">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold text-indigo-400 tracking-wide">skills.md</span>
          <div className="hidden sm:flex gap-6 text-xs text-white/50">
            <a href="#how" className="hover:text-white transition-colors">How to Command</a>
            <a href="#protocol" className="hover:text-white transition-colors">Protocol</a>
            <a href="#examples" className="hover:text-white transition-colors">Examples</a>
            <a href="#setup" className="hover:text-white transition-colors">Setup</a>
          </div>
          <a href="https://github.com/henrynkoh/ai-skills" target="_blank" rel="noopener noreferrer"
            className="text-xs text-white/40 hover:text-white/80 transition-colors">GitHub →</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-20 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs mb-8">
          150,000+ skills available · growing daily
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
          How to Command AI So{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
            skills.md Activates
          </span>
        </h1>
        <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
          Without the right command format, your AI agent uses generic reasoning and skips
          150,000+ specialized skills. Learn exactly how to phrase every task so the full
          7-step skill selection protocol runs automatically.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href="#how" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-medium transition-colors">
            See Command Formats
          </a>
          <a href="#setup" className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium transition-colors">
            Quick Setup →
          </a>
        </div>
      </section>

      {/* Trigger words */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-center text-xs font-semibold text-white/30 uppercase tracking-widest mb-8">
          Phrases that activate vs. phrases that skip the protocol
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TRIGGERS.map((t) => (
            <div key={t.phrase}
              className={`rounded-lg px-4 py-3 text-center text-xs font-mono border ${
                t.works
                  ? "bg-green-500/10 border-green-500/20 text-green-400"
                  : "bg-red-500/10 border-red-500/20 text-red-400"
              }`}>
              <div className="text-xs mb-1 opacity-60">{t.works ? "✓ activates" : "✗ skips"}</div>
              {t.phrase}
            </div>
          ))}
        </div>
      </section>

      {/* Command formats */}
      <section id="how" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-center">Command Formats by Tool</h2>
        <p className="text-white/40 text-center mb-10 text-sm">Select your AI tool</p>
        <div className="flex gap-2 mb-10 justify-center">
          {TOOLS.map((tool) => (
            <button key={tool} onClick={() => setActiveTool(tool)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all border ${
                activeTool === tool
                  ? "bg-indigo-600 border-indigo-500 text-white"
                  : "bg-white/5 border-white/10 text-white/50 hover:text-white hover:bg-white/10"
              }`}>
              {tool}
            </button>
          ))}
        </div>
        <div className="space-y-6">
          {formats.map((f, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-white/3 p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="text-sm font-semibold text-indigo-300">{f.label}</span>
                <button onClick={() => copy(f.code, `fmt-${activeTool}-${i}`)}
                  className="shrink-0 text-xs px-3 py-1 rounded border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white">
                  {copied === `fmt-${activeTool}-${i}` ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre className="bg-[#0d1117] border border-indigo-500/20 rounded-lg p-4 text-xs text-green-300 font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {f.code}
              </pre>
              <p className="mt-3 text-xs text-white/40 leading-relaxed">{f.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Protocol steps */}
      <section id="protocol" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-center">What Happens When You Command Correctly</h2>
        <p className="text-white/40 text-center mb-14 text-sm">All 7 steps run before the agent returns any output</p>
        <div className="relative">
          <div className="absolute left-8 top-10 bottom-10 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-amber-500 hidden sm:block" />
          <div className="space-y-4">
            {STEPS.map((s) => (
              <div key={s.num} className="flex gap-6 items-start">
                <div className={`shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white font-bold text-lg z-10`}>
                  {s.num}
                </div>
                <div className="flex-1 pt-2 pb-4 border-b border-white/5">
                  <div className="font-semibold text-white mb-1">{s.title}</div>
                  <div className="text-sm text-white/40 leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Good vs Bad */}
      <section id="examples" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-center">Good vs. Bad Commands</h2>
        <p className="text-white/40 text-center mb-14 text-sm">
          The difference is always whether skills.md is explicitly referenced
        </p>
        <div className="space-y-6">
          {GOOD_BAD.map((item, i) => (
            <div key={i} className="rounded-xl border border-white/8 bg-white/3 p-6">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-red-500/15 text-red-400 border border-red-500/20 mb-2">
                    ✗ Skips protocol
                  </span>
                  <div className="bg-[#0d1117] border border-red-500/20 rounded-lg p-3 font-mono text-sm text-red-300">
                    {item.bad}
                  </div>
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-green-500/15 text-green-400 border border-green-500/20 mb-2">
                    ✓ Activates protocol
                  </span>
                  <div className="bg-[#0d1117] border border-green-500/20 rounded-lg p-3 font-mono text-sm text-green-300">
                    {item.good}
                  </div>
                </div>
              </div>
              <p className="text-xs text-white/40 border-t border-white/5 pt-3">{item.reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Setup */}
      <section id="setup" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-center">Quick Setup</h2>
        <p className="text-white/40 text-center mb-14 text-sm">
          4 steps and every future task triggers the protocol automatically
        </p>
        <div className="space-y-4">
          {SETUP.map((s, i) => (
            <div key={i} className="flex gap-5 items-start">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                {s.step}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white/70 mb-2">{s.title}</div>
                <div className="relative">
                  <pre className="bg-[#0d1117] border border-indigo-500/20 rounded-lg p-4 text-xs text-green-300 font-mono overflow-x-auto">
                    {s.code}
                  </pre>
                  <button onClick={() => copy(s.code, `setup-${i}`)}
                    className="absolute top-2 right-2 text-xs px-2 py-1 rounded border border-white/10 bg-black/40 hover:bg-white/10 transition-colors text-white/40 hover:text-white">
                    {copied === `setup-${i}` ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The One Rule */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center">
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-10">
          <div className="text-4xl mb-4">⚡</div>
          <h2 className="text-2xl font-bold mb-4">The One Rule</h2>
          <p className="text-white/60 leading-relaxed mb-6">
            For every task, either reference{" "}
            <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-sm">@skills.md</code>{" "}
            inline, or add the protocol permanently to{" "}
            <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-sm">CLAUDE.md</code>{" "}
            or{" "}
            <code className="text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded text-sm">.cursorrules</code>.
            Without one of these, the agent skips the 150,000+ skill search and falls back to generic reasoning.
          </p>
          <div className="bg-[#0d1117] border border-indigo-500/20 rounded-lg p-4 text-left font-mono text-sm text-green-300">
            @skills.md [any task] → protocol runs → best skill found → task done
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6 text-center text-xs text-white/20">
        <a href="https://github.com/henrynkoh/ai-skills" target="_blank" rel="noopener noreferrer"
          className="hover:text-white/60 transition-colors">
          github.com/henrynkoh/ai-skills
        </a>
        {" "} · skills.md protocol · 150,000+ skills · growing daily
      </footer>
    </main>
  );
}
