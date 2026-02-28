import { useState } from "react";

const phases = [
  {
    id: 1,
    emoji: "🚀",
    label: "THE LAUNCHPAD",
    sublabel: "Beginner",
    color: "#00D4FF",
    bg: "#001a2e",
    lessons: [
      {
        title: "Pre-Flight Checklist",
        subtitle: "Setup & Requirements",
        time: "15 min",
        badge: "🧰 Gear Up",
        content: [
          "Requirements: macOS, Linux, or Windows WSL2",
          "Node.js 18+ OR use native binary installer",
          "A Claude Pro ($20/mo) or Max ($100/mo) account",
          "A terminal you're comfortable with",
          "Any code project to experiment with (even a folder with one file!)"
        ],
        tip: "💡 Don't have a project? No problem! Claude can create one from scratch. Just make an empty folder."
      },
      {
        title: "Installation & First Contact",
        subtitle: "Getting Claude Code running",
        time: "20 min",
        badge: "🛸 First Contact",
        content: [
          "Install: `npm install -g @anthropic-ai/claude-code` (or native binary)",
          "Navigate to a project: `cd my-project`",
          "Launch: `claude`",
          "Log in with your Anthropic account",
          "Explore the welcome screen — your session info lives here",
          "Type `/help` to see all available commands"
        ],
        challenge: "🎯 Quick Win #1: Ask Claude: 'What is this project and how do I run it?'"
      },
      {
        title: "CLAUDE.md — Your AI's Brain",
        subtitle: "The most important file you'll ever write",
        time: "25 min",
        badge: "🧠 Mind Meld",
        content: [
          "CLAUDE.md loads automatically into EVERY session",
          "Tell Claude: your tech stack, coding style, project context",
          "Keep it FOCUSED — it eats context window space",
          "Example: 'Use TypeScript. Prefer functional components. No default exports.'",
          "Link to external docs rather than pasting content into it"
        ],
        tip: "💡 Think of CLAUDE.md as the onboarding doc you'd write for a new teammate who forgets everything each day."
      },
      {
        title: "The Permission System",
        subtitle: "Understanding what Claude can and can't do alone",
        time: "15 min",
        badge: "🔑 Access Granted",
        content: [
          "Claude asks before modifying any file — this is by design",
          "'Accept' approves one change, 'Accept All' enables session-wide trust",
          "Headless mode: `claude -p 'question'` for quick one-liner answers",
          "Danger mode: `--dangerously-skip-permissions` (removes all prompts — use carefully!)",
          "Best practice: Use Accept All for exploratory sessions, manual review for production"
        ],
        tip: "⚠️ dangerously-skip-permissions is like 'yolo mode' — powerful for trusted projects, not for unfamiliar codebases."
      }
    ],
    project: {
      name: "PROJECT 1: 'Claude, Meet My Mess'",
      emoji: "🗑️",
      desc: "Take your messiest, most-embarrassing script or file and have Claude Code transform it.",
      steps: [
        "Open Claude Code in the folder containing your messiest code",
        "Say: 'Analyze this file and tell me what you think'",
        "Ask: 'Rewrite this with clear variable names and add comments'",
        "Ask: 'Write a README explaining what this does'",
        "Ask: 'Add basic error handling'",
        "Compare before and after — feel the satisfaction 😌"
      ],
      xp: "🏆 Earn Badge: Code Whisperer"
    }
  },
  {
    id: 2,
    emoji: "✈️",
    label: "THE COCKPIT",
    sublabel: "Intermediate",
    color: "#7C3AED",
    bg: "#0d0019",
    lessons: [
      {
        title: "Plan Mode: Think Before You Act",
        subtitle: "Avoid the assumption rabbit hole",
        time: "20 min",
        badge: "🗺️ Master Planner",
        content: [
          "Use Plan Mode for ANY task touching 2+ files",
          "Claude shows you the plan BEFORE executing — you can redirect",
          "Prompt: 'Before doing anything, show me your plan for this'",
          "Review: Does the plan match your intent? Push back if not",
          "Once approved, say 'Proceed' and watch it execute"
        ],
        tip: "💡 Jumping straight to implementation leads to Claude making assumptions that compound badly. Plan first, execute with confidence."
      },
      {
        title: "Context Management Mastery",
        subtitle: "Keep Claude sharp across long sessions",
        time: "25 min",
        badge: "🧹 Context Keeper",
        content: [
          "Use `/clear` every time you start a NEW task (doesn't remove CLAUDE.md)",
          "Queue multiple tasks: type them all before hitting enter",
          "Claude is smart about queued tasks — it waits for your input when needed",
          "@-mention files explicitly: '@src/auth.js what does this do?'",
          "Use subagents for isolated tasks to prevent context bloating"
        ],
        challenge: "🎯 Practice: Start a session, queue 3 small tasks, watch Claude work through them"
      },
      {
        title: "Communicating Like a Colleague",
        subtitle: "Get dramatically better results with better prompts",
        time: "30 min",
        badge: "💬 Eloquent Engineer",
        content: [
          "Give CONTEXT, not just commands: explain the WHY",
          "Bad: 'Fix this' → Good: 'This function is called 1000x/sec. Optimize for speed.'",
          "Push back freely: 'No, use X instead' — Claude adapts, never gets offended",
          "Ask for explanation: 'Fix this AND explain what was wrong'",
          "Research mode: 'Search the web for best practices and apply them'"
        ],
        tip: "💡 The quality of your output is directly proportional to the quality of your context."
      },
      {
        title: "Git Integration & Automation",
        subtitle: "Claude Code as your commit buddy",
        time: "20 min",
        badge: "🌿 Branch Boss",
        content: [
          "Ask Claude to write your commit messages",
          "Generate PR descriptions: 'Write a PR description for these changes'",
          "Run `/install-github-app` for automatic PR reviews",
          "Ask Claude to review your own PR before submitting",
          "Generate changelogs from git history"
        ]
      }
    ],
    project: {
      name: "PROJECT 2: Weather Dashboard",
      emoji: "🌦️",
      desc: "Build a real weather app — and intentionally break it so you can debug with Claude's help.",
      steps: [
        "Say: 'Scaffold a Python Flask weather dashboard app'",
        "Let Claude build the structure, then say 'Now add OpenWeatherMap API integration'",
        "Run it — something will probably break. That's the point!",
        "Paste the error and say: 'Fix this and explain what went wrong'",
        "Add a feature: 'Now add a 5-day forecast view'",
        "Ask Claude to write git commit messages for each change"
      ],
      xp: "🏆 Earn Badge: Debug Detective"
    }
  },
  {
    id: 3,
    emoji: "🛩️",
    label: "COCKPIT PRO",
    sublabel: "Intermediate-Advanced",
    color: "#059669",
    bg: "#001a0e",
    lessons: [
      {
        title: "Refactoring Existing Codebases",
        subtitle: "Turn legacy code into clean architecture",
        time: "35 min",
        badge: "♻️ Refactor King",
        content: [
          "Start: 'Analyze this codebase and suggest the top 5 refactors'",
          "Tackle one at a time — don't try to refactor everything at once",
          "Use CLAUDE.md to enforce your patterns during refactoring",
          "Ask: 'Are there any anti-patterns you notice?'",
          "Always ask Claude to explain WHY it's making structural changes"
        ]
      },
      {
        title: "Documentation That Actually Gets Written",
        subtitle: "Let Claude do the docs you've been avoiding",
        time: "25 min",
        badge: "📚 Doc Star",
        content: [
          "JSDoc/docstrings: 'Add documentation to all public functions'",
          "README: 'Write a comprehensive README for this project'",
          "API docs: 'Document all these endpoints in OpenAPI format'",
          "Architecture docs: 'Explain the architecture of this codebase'",
          "Changelog: 'Write a CHANGELOG for these recent commits'"
        ]
      },
      {
        title: "Testing Strategies with Claude",
        subtitle: "Write tests that actually test things",
        time: "40 min",
        badge: "🧪 Test Whisperer",
        content: [
          "Key instruction: 'Write tests that exercise REAL functionality, not mocks'",
          "Coverage: 'What code paths aren't covered by tests?'",
          "TDD approach: 'Write failing tests first, then implement to make them pass'",
          "Edge cases: 'What edge cases am I not testing?'",
          "Integration tests: 'Write integration tests for the user registration flow'"
        ],
        tip: "⚠️ Claude's default is mock-heavy tests. Always specify you want tests that exercise real logic."
      },
      {
        title: "Headless Mode & Shell Scripts",
        subtitle: "Claude Code without the conversation",
        time: "30 min",
        badge: "🤖 Script Sorcerer",
        content: [
          "`claude -p 'question'` — one-shot query, no interactive session",
          "`claude -c` — continue the previous conversation",
          "`claude -r` — run in script mode",
          "Build bash scripts that use Claude for code reviews",
          "Example: `git diff | claude -p 'Review these changes for bugs'`"
        ]
      }
    ],
    project: {
      name: "PROJECT 3: 'Automate My Workflow'",
      emoji: "⚡",
      desc: "Pick something you do manually at work or in life and automate it. Make it personal.",
      steps: [
        "Choose: a task you do repeatedly (file renaming, data processing, report generation...)",
        "Describe it to Claude: 'I spend 30 min/week doing X. Here's how it works: ...'",
        "Let Claude scaffold the automation",
        "Ask Claude to write the test suite",
        "Ask Claude to write the documentation",
        "Ask Claude to refactor the first draft into clean code"
      ],
      xp: "🏆 Earn Badge: Automation Architect"
    }
  },
  {
    id: 4,
    emoji: "🌌",
    label: "MISSION CONTROL",
    sublabel: "Advanced",
    color: "#DC2626",
    bg: "#1a0000",
    lessons: [
      {
        title: "Hooks: Automate Claude's Behavior",
        subtitle: "Event-driven superpowers",
        time: "45 min",
        badge: "🪝 Hook Master",
        content: [
          "PreToolUse hooks — run BEFORE Claude writes/modifies a file",
          "PostToolUse hooks — run AFTER an action completes",
          "Practical hook: auto-format code after every write",
          "Practical hook: auto-run tests after every code change",
          "Practical hook: lint check before committing"
        ],
        tip: "💡 Hooks turn Claude Code into a fully automated CI pipeline running on your local machine."
      },
      {
        title: "MCP Servers: Connect Everything",
        subtitle: "Model Context Protocol = unlimited integrations",
        time: "50 min",
        badge: "🔌 MCP Wizard",
        content: [
          "MCP = a protocol for connecting Claude to any external service",
          "Install MCP servers for: GitHub, databases, Jira, Slack, APIs",
          "Example: GitHub MCP lets Claude directly create PRs and branches",
          "Example: Database MCP lets Claude query your DB during development",
          "Build a simple custom MCP server for your own internal tools"
        ]
      },
      {
        title: "Multi-Agent Workflows",
        subtitle: "Divide and conquer",
        time: "40 min",
        badge: "🤖🤖 Agent Orchestrator",
        content: [
          "Subagents handle isolated tasks with their own context window",
          "Use case: Agent A analyzes, Agent B implements, Agent C writes tests",
          "Parallel agents for different components of a large feature",
          "Orchestration patterns: sequential vs parallel vs conditional",
          "When NOT to use multi-agent (overhead vs benefit tradeoff)"
        ]
      },
      {
        title: "Custom Slash Commands",
        subtitle: "Build your personal command center",
        time: "30 min",
        badge: "⌨️ Command Creator",
        content: [
          "Add custom /commands to your CLAUDE.md",
          "Example: /review — runs your standard code review checklist",
          "Example: /deploy-check — pre-deployment validation routine",
          "Share commands across a team via shared CLAUDE.md",
          "Chain commands for complex multi-step workflows"
        ]
      }
    ],
    project: {
      name: "PROJECT 4: AI Email Automation System",
      emoji: "📧",
      desc: "Build a production-ready email classifier and auto-responder — a real tool for real use.",
      steps: [
        "Set up: 'I want to build an email classifier that categorizes support emails'",
        "Use MCP to connect Claude to a Gmail or SMTP source",
        "Build classifier agent: 'Categorize this email by urgency and type'",
        "Build responder agent: 'Draft a professional response for this category'",
        "Add hooks: auto-format responses, validate before sending",
        "Add custom /commands: /urgent, /routine, /escalate"
      ],
      xp: "🏆 Earn Badge: System Architect"
    }
  },
  {
    id: 5,
    emoji: "⭐",
    label: "INTERSTELLAR",
    sublabel: "Expert",
    color: "#F59E0B",
    bg: "#1a1200",
    lessons: [
      {
        title: "Navigating Large Codebases",
        subtitle: "Claude Code at enterprise scale",
        time: "45 min",
        badge: "🗺️ Codebase Navigator",
        content: [
          "Pattern searching: 'Find all places where we validate user input'",
          "Dependency analysis: 'What would break if I changed this function?'",
          "Architecture audit: 'Describe the overall architecture and identify concerns'",
          "Security scan: 'Act as a security engineer and audit this codebase'",
          "Performance audit: 'Find N+1 queries and performance bottlenecks'"
        ]
      },
      {
        title: "CI/CD Integration",
        subtitle: "Claude in your deployment pipeline",
        time: "40 min",
        badge: "⚙️ Pipeline Pro",
        content: [
          "GitHub Actions: run Claude Code as part of CI checks",
          "Automated PR reviews on every pull request",
          "Auto-generate release notes from merged PRs",
          "Security scanning on every push",
          "Automated documentation updates when code changes"
        ]
      },
      {
        title: "Advanced Prompt Engineering for Code",
        subtitle: "Extract maximum value from every session",
        time: "35 min",
        badge: "🎯 Prompt Artisan",
        content: [
          "Role prompting: 'Act as a senior [security/performance/accessibility] engineer'",
          "Chain-of-thought for complex bugs: 'Think through this step by step'",
          "Constraint prompting: 'Solve this without adding any new dependencies'",
          "Context window optimization: what to include vs exclude",
          "Iterating on bad outputs: how to redirect without starting over"
        ]
      },
      {
        title: "Troubleshooting & Recovery",
        subtitle: "What to do when Claude goes sideways",
        time: "25 min",
        badge: "🛠️ Crisis Manager",
        content: [
          "Claude in a loop? /clear and restart with better context",
          "Wrong architectural direction? Say 'Stop. Let me give you a different constraint.'",
          "Context too long? Use /clear — CLAUDE.md saves your preferences",
          "Claude making assumptions? Ask it to list its assumptions first",
          "Bad output? Push back explicitly: 'That approach won't work because X'"
        ]
      }
    ],
    project: {
      name: "FINAL PROJECT: Full-Stack Production App",
      emoji: "🏗️",
      desc: "Build a complete, deployable full-stack web application from scratch using every skill you've learned.",
      steps: [
        "Choose your app idea — something YOU would actually use",
        "Use Plan Mode to design the full architecture first",
        "Let Claude scaffold frontend (React) + backend (Node/Python)",
        "Use hooks to enforce formatting and testing throughout",
        "Have Claude write comprehensive test suites",
        "Use Claude to write all documentation",
        "Deploy with Claude's guidance",
        "🎉 Share what you built!"
      ],
      xp: "🏆 FINAL BADGE: Claude Code Master ⭐"
    }
  }
];

const tips = [
  { icon: "🧹", tip: "Use /clear between tasks — context is precious" },
  { icon: "🔄", tip: "Claude doesn't get offended — push back freely" },
  { icon: "🎯", tip: "Give context and WHY, not just what to do" },
  { icon: "📋", tip: "CLAUDE.md is your AI's memory — keep it sharp" },
  { icon: "⚡", tip: "Queue multiple tasks to avoid waiting around" },
  { icon: "🧪", tip: "Always ask for 'real tests, not mock-heavy tests'" }
];

export default function App() {
  const [activePhase, setActivePhase] = useState(0);
  const [expandedLesson, setExpandedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [showProject, setShowProject] = useState(false);

  const phase = phases[activePhase];
  const totalLessons = phases.reduce((acc, p) => acc + p.lessons.length, 0);
  const progress = Math.round((completedLessons.size / totalLessons) * 100);

  const toggleComplete = (key) => {
    setCompletedLessons(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#030712",
      fontFamily: "'Courier New', monospace",
      color: "#e2e8f0",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Starfield */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse at 20% 20%, #0a1628 0%, #030712 60%)"
      }}>
        {[...Array(40)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: Math.random() > 0.8 ? "3px" : "1px",
            height: Math.random() > 0.8 ? "3px" : "1px",
            background: "#ffffff",
            borderRadius: "50%",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.7 + 0.2
          }} />
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto", padding: "24px 16px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🚀</div>
          <h1 style={{
            fontSize: 28, fontWeight: 900, margin: "0 0 4px",
            letterSpacing: "-0.5px",
            background: "linear-gradient(135deg, #00D4FF, #7C3AED, #F59E0B)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            CLAUDE CODE: MISSION BRIEFING
          </h1>
          <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 16px" }}>
            From Zero to Production-Grade AI Development
          </p>

          {/* Progress Bar */}
          <div style={{ background: "#1e293b", borderRadius: 99, height: 8, overflow: "hidden", maxWidth: 400, margin: "0 auto 8px" }}>
            <div style={{
              height: "100%", borderRadius: 99,
              background: "linear-gradient(90deg, #00D4FF, #7C3AED)",
              width: `${progress}%`,
              transition: "width 0.5s ease"
            }} />
          </div>
          <p style={{ fontSize: 12, color: "#475569" }}>
            {completedLessons.size}/{totalLessons} lessons complete · {progress}% mission progress
          </p>
        </div>

        {/* Phase Selector */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, overflowX: "auto", paddingBottom: 4 }}>
          {phases.map((p, i) => (
            <button
              key={i}
              onClick={() => { setActivePhase(i); setExpandedLesson(null); setShowProject(false); }}
              style={{
                flex: "0 0 auto",
                padding: "8px 14px",
                borderRadius: 8,
                border: `1px solid ${activePhase === i ? p.color : '#1e293b'}`,
                background: activePhase === i ? `${p.color}22` : "#0f172a",
                color: activePhase === i ? p.color : "#475569",
                cursor: "pointer",
                fontSize: 12,
                fontFamily: "inherit",
                fontWeight: activePhase === i ? 700 : 400,
                transition: "all 0.2s"
              }}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>

        {/* Phase Header */}
        <div style={{
          background: `${phase.bg}`,
          border: `1px solid ${phase.color}33`,
          borderRadius: 12,
          padding: "20px 24px",
          marginBottom: 16
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 36 }}>{phase.emoji}</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: phase.color }}>{phase.label}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>Phase {phase.id} · {phase.sublabel}</div>
            </div>
          </div>
        </div>

        {/* Lessons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
          {phase.lessons.map((lesson, li) => {
            const key = `${activePhase}-${li}`;
            const isExpanded = expandedLesson === li;
            const isDone = completedLessons.has(key);
            return (
              <div key={li} style={{
                background: isDone ? `${phase.color}11` : "#0f172a",
                border: `1px solid ${isExpanded ? phase.color : isDone ? phase.color + "44" : "#1e293b"}`,
                borderRadius: 10,
                overflow: "hidden",
                transition: "all 0.2s"
              }}>
                <div
                  onClick={() => setExpandedLesson(isExpanded ? null : li)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "14px 16px", cursor: "pointer"
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    border: `2px solid ${isDone ? phase.color : "#334155"}`,
                    background: isDone ? phase.color : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, color: isDone ? "#000" : "#475569",
                    flexShrink: 0, cursor: "pointer"
                  }}
                    onClick={(e) => { e.stopPropagation(); toggleComplete(key); }}
                  >
                    {isDone ? "✓" : li + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: isExpanded ? phase.color : "#e2e8f0" }}>
                      {lesson.title}
                    </div>
                    <div style={{ fontSize: 12, color: "#475569" }}>{lesson.subtitle}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "#334155", background: "#1e293b", padding: "2px 8px", borderRadius: 99 }}>⏱ {lesson.time}</span>
                    <span style={{ color: "#334155", fontSize: 12 }}>{isExpanded ? "▲" : "▼"}</span>
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${phase.color}22` }}>
                    <div style={{ paddingTop: 12 }}>
                      {/* Badge */}
                      <span style={{
                        display: "inline-block", marginBottom: 12,
                        background: `${phase.color}22`, color: phase.color,
                        padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 700
                      }}>{lesson.badge}</span>

                      {/* Content */}
                      <ul style={{ margin: "0 0 12px", padding: 0, listStyle: "none" }}>
                        {lesson.content.map((c, ci) => (
                          <li key={ci} style={{
                            padding: "5px 0",
                            borderBottom: ci < lesson.content.length - 1 ? "1px solid #1e293b" : "none",
                            fontSize: 13,
                            color: "#94a3b8",
                            paddingLeft: 16,
                            position: "relative"
                          }}>
                            <span style={{ position: "absolute", left: 0, color: phase.color }}>›</span>
                            <code style={{ background: "transparent", fontFamily: "inherit" }}>{c}</code>
                          </li>
                        ))}
                      </ul>

                      {lesson.tip && (
                        <div style={{
                          background: "#0f2a1a", border: "1px solid #064e3b",
                          borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#6ee7b7"
                        }}>{lesson.tip}</div>
                      )}
                      {lesson.challenge && (
                        <div style={{
                          background: "#1a1200", border: "1px solid #92400e",
                          borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#fcd34d",
                          marginTop: lesson.tip ? 8 : 0
                        }}>{lesson.challenge}</div>
                      )}

                      <button
                        onClick={() => toggleComplete(key)}
                        style={{
                          marginTop: 12,
                          padding: "6px 16px",
                          background: isDone ? "#1e293b" : phase.color,
                          color: isDone ? "#475569" : "#000",
                          border: "none", borderRadius: 6,
                          cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: 700
                        }}
                      >
                        {isDone ? "✓ Completed" : "Mark Complete"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Project */}
        <div style={{
          background: "#0f172a",
          border: `2px dashed ${phase.color}66`,
          borderRadius: 12,
          overflow: "hidden",
          marginBottom: 24
        }}>
          <div
            onClick={() => setShowProject(!showProject)}
            style={{
              padding: "16px 20px",
              cursor: "pointer",
              display: "flex", alignItems: "center", gap: 12
            }}
          >
            <span style={{ fontSize: 28 }}>{phase.project.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 900, color: phase.color, fontSize: 14 }}>{phase.project.name}</div>
              <div style={{ fontSize: 12, color: "#475569" }}>Click to see the challenge</div>
            </div>
            <span style={{ color: "#334155" }}>{showProject ? "▲" : "▼"}</span>
          </div>

          {showProject && (
            <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${phase.color}22` }}>
              <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 12 }}>{phase.project.desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {phase.project.steps.map((step, si) => (
                  <div key={si} style={{
                    display: "flex", gap: 10, alignItems: "flex-start",
                    padding: "6px 10px",
                    background: "#1e293b", borderRadius: 6, fontSize: 13
                  }}>
                    <span style={{ color: phase.color, fontWeight: 700, flexShrink: 0 }}>{si + 1}.</span>
                    <span style={{ color: "#94a3b8" }}>{step}</span>
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: 14,
                background: `${phase.color}22`,
                border: `1px solid ${phase.color}44`,
                borderRadius: 8, padding: "10px 14px",
                fontSize: 13, fontWeight: 700, color: phase.color,
                textAlign: "center"
              }}>
                {phase.project.xp}
              </div>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#475569", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
            ⚡ Pro Tips
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 8 }}>
            {tips.map((t, i) => (
              <div key={i} style={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 12,
                color: "#64748b",
                display: "flex", gap: 8, alignItems: "flex-start"
              }}>
                <span>{t.icon}</span>
                <span>{t.tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 10,
          padding: "16px 20px",
          fontSize: 12,
          color: "#475569",
          textAlign: "center"
        }}>
          <strong style={{ color: "#64748b" }}>📚 Official Resources: </strong>
          docs.claude.com · anthropic.skilljar.com/claude-code-in-action · claudelog.com/claude-code-tutorial
        </div>

      </div>
    </div>
  );
}

