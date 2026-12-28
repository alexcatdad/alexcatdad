# Profile

## Alex Alexandrescu

- Senior Full-Stack Engineer · Agentic Engineering
- I build AI products and help engineers use coding agents in their day-to-day work. I turn recurring code review feedback into reusable skills and put checks in CI where the result can be tested. I built Scratchpad so Claude Code and Codex can share decisions across worktrees. I’ve also founded a development agency, managed engineers and helped companies across Europe build remote teams. I started in software in 2010.
- alex@escu.dev
- https://escu.dev/
- Bucharest, Romania · Europe/Bucharest
- Romanian · Native
- English · Professional working proficiency

## Project I’m most proud of

- The invoice verification platform at Asource is the project I’m most proud of.
- A weekend surcharge can be legitimate. Comparing the invoice to the base price by hand also means checking exceptions such as out-of-hours rates and indexation.
- I built a review path for charges the evidence couldn’t settle. The pipeline chunks contracts, creates embeddings and uses an LLM to extract pricing facts. Retrieval-augmented generation (RAG) brings relevant contract terms into the check for each invoice line. I kept the retrieved passages with the finding so the reviewer can check the reasoning.
- An invoice lists a weekend rate but gives no service date. The reviewer sees the line, the prompt and the relevant contract excerpts. The reviewer chooses between three options. They can ask the vendor for clarification using a model-drafted message, approve the invoice, or reject it and refer it to finance for reconsideration.
- My sole-developer role was specific to this platform. The company’s overall staffing is outside this example. My separate public work on invoice formats demonstrates parsing and testing. It doesn’t document Asource’s internal decision rules.

## Work preferences

- As of 2026-12-28
- Permanent employment, Contract, Consulting
- Senior full-stack engineering, CI setup and optimization, Agentic engineering implementation, maintenance and leadership, Engineering management, Building teams
- Remote is my preference. I consider hybrid offers case by case. I’m flexible about team time zones.
- I build AI features for customers and help teams adopt coding agents. Company-approved agents are fine. A blanket ban on coding agents rules out a role for me, even if the location works.
- I discuss rates privately.
- Full-time from 1 December 2025. The end date and continuation are unconfirmed.

# Experience

## Asource · Full-Stack Developer · Started 2025-12-01

- I rebuilt Asource’s invoice compliance platform. I was the sole developer on that product, responsible for the API, frontend and invoice verification pipeline.
- Built the invoice verification pipeline from intake to human review. Reviewers see the disputed line next to the contract text that could explain it and can ask the supplier for missing evidence.
- Reconstructed undocumented requirements during the move from Flask and Vue to TypeScript. Swedish suppliers still used Svefaktura, a different XML schema. That discovery helped motivate my public invoice normalization library.
- Built the React review interface, Elysia API, PostgreSQL data model and Temporal workflows. Improved local development and deployment workflows with Playwright, GitHub Actions and Woodpecker CI.

## Conversy · Software Architect & Engineering Consultant · 2023-01 – 2025-11

- I owned architecture and delivery across the database, API, authentication and production frontend in a team of three. The voice biometrics platform handled speech-to-text, speaker identification and transcript analysis.
- Designed and shipped Conversy’s first LLM pipeline for transcript analysis. I used LangGraph to model which questions depended on earlier answers and built a way for people to review the results.
- Built the ML platform’s first production frontend with Next.js, TypeScript and Tailwind CSS.
- Designed the database schema and API contracts. Implemented authentication and rate limiting.
- Built internal CI and verification tools in Go.
- Speech-to-text and speaker identification were capabilities of the platform. My own AI delivery was the transcript analysis pipeline and review interface.

## Independent consulting · Software engineering and technical due diligence

- I take on short assignments when a team needs a specific skill or help recovering a service. My first technical due diligence engagement was in 2016. From around 2021 I regularly took on short projects alongside other roles.
- Built customer-facing and internal Go APIs in 2024–2025. Worked on logging, concurrent request handling and keeping memory allocations low.
- Migrated CI from CircleCI to GitHub Actions and tuned runner usage and CI minutes. Connected Jira to GitHub, introduced local integration tests and added Playwright browser checks for applications with single sign-on.
- An S3 path changed and static assets stopped loading. I restored service by rolling the CDN back to its last working configuration, traced the cause and delivered an incident report with prevention recommendations.
- Conducted engineering reviews for acquisition or IPO due diligence. Examined controls for personal data exposure and GDPR requirements and checked library licenses against proposed contract terms. Legal advice was outside my scope.
- These were separate short engagements. The 2024–2025 dates refer to the Go APIs. The CI migration, automation and incident recovery work are undated. Specific CI savings, request volumes and benchmark figures are undocumented.

## Technically Correct · Founder & Lead Engineer · 2021-09 – 2022-12

- Founded a software development agency, won client work and led delivery on five production projects.
- Managed five direct reports within a 24-person team that included contractors and nontechnical staff.
- One engagement through the agency was the oetker.com rebuild for RCKT.

## RCKT · Senior Software Engineer · 2021-11 – 2022-07

- Contracted through Technically Correct with a Berlin-based agency.
- Made architecture decisions and rebuilt oetker.com.

## FANtium · Technical Product Manager · 2022-06 – 2023-01

- Sports technology startup.
- Translated business requirements into technical specifications and coordinated work across engineering and product.

## Marley Spoon · Engineering Manager · 2021-06 – 2021-10

- Project-based engagement at a meal kit delivery company.
- Led eight engineers in migrating a legacy PHP application to Next.js with containerized CI/CD.
- Eight engineers worked on the migration. The reporting structure is undocumented.

## MVP Match · Head of Technical Operations · 2020-05 – 2021-06

- Berlin-based technical talent marketplace.
- Built client teams ranging from one generalist to 15–20 people. Owned sourcing, screening, recruitment, setup, onboarding and training.
- Built a technical screening process. The process covered more than 310 candidate profiles and had a 65% acceptance rate.
- Handed daily leadership to product and project managers and stayed responsible for escalations.
- Gave talks and advised companies in Germany and across the EU on remote hiring, candidate fit and building working relationships.
- The screening figures cover the process as a whole. My own screening volume is undocumented.

## ADAMOS · Engineering Manager · 2019-01 – 2020-12

- Industrial IoT company based in Darmstadt.
- Led a seven-person team building a new industrial IoT platform, including its API contracts and plugin marketplace.

## MVP Factory · Engineering Manager · 2019-05 – 2020-05

- Software development consultancy.
- Managed concurrent client work. On my largest project seven people reported directly to me, four developers, two QA engineers and a designer.
- Gave talks and advised companies in Germany and across the EU on remote hiring, candidate fit and building working relationships.

## MVP Factory · Technical Lead · 2017-08 – 2019-05

- Software development consultancy.
- Built and scaled distributed JavaScript development teams.

## Stefanini EMEA · JavaScript Tech Lead · 2016-10 – 2017-08

- Global IT services company.
- Led JavaScript development across client outsourcing engagements.

## Talkbe · Angular 2 Developer · 2016-05 – 2016-10

- Chatbot startup.
- Built an Angular 2 dashboard for tracking chatbot campaign performance.

## Teads Studio (formerly Brainient) · Rich Media Engineer · 2014-07 – 2016-05

- Advertising technology company.
- Built interactive video and canvas games with strict performance requirements.

## eMAG · PHP Developer · 2014-03 – 2014-05

- Romanian online retailer.
- Developed features for the e-commerce platform using PHP and Symfony.

## KUBIS Interactive · Web Developer · 2012-08 – 2014-03

- Romanian digital agency.
- Built full-stack projects with Laravel, AWS, and MongoDB, including a Facebook contest campaign.

## Stefanini Infinit (Infinit Agency) · Flash Developer · 2011-10 – 2012-08

- Digital agency.
- Developed Flash and augmented reality mobile apps and experimental interactive media.

## SIVECO Romania · Freelance Flash Developer · 2010-02 – 2011-10

- Educational software company.
- Converted educational materials into interactive Flash content with knowledge checks.

# Leadership

## Management scope

- At MVP Factory up to seven people reported directly to me on a project. At Technically Correct I had five direct reports within a wider team of 24. Other team sizes describe project leadership or hiring. Direct-report counts for those roles are unconfirmed.

## Conversy · Software Architect & Engineering Consultant · 2023-01 – 2025-11

- I owned architecture and delivery across the database, API, authentication and production frontend in a team of three. The voice biometrics platform handled speech-to-text, speaker identification and transcript analysis.
- Designed and shipped Conversy’s first LLM pipeline for transcript analysis. I used LangGraph to model which questions depended on earlier answers and built a way for people to review the results.
- Built the ML platform’s first production frontend with Next.js, TypeScript and Tailwind CSS.
- Designed the database schema and API contracts. Implemented authentication and rate limiting.
- Built internal CI and verification tools in Go.

## Technically Correct · Founder & Lead Engineer · 2021-09 – 2022-12

- Founded a software development agency, won client work and led delivery on five production projects.
- Managed five direct reports within a 24-person team that included contractors and nontechnical staff.
- One engagement through the agency was the oetker.com rebuild for RCKT.

## Marley Spoon · Engineering Manager · 2021-06 – 2021-10

- Project-based engagement at a meal kit delivery company.
- Led eight engineers in migrating a legacy PHP application to Next.js with containerized CI/CD.

## MVP Match · Head of Technical Operations · 2020-05 – 2021-06

- Berlin-based technical talent marketplace.
- Built client teams ranging from one generalist to 15–20 people. Owned sourcing, screening, recruitment, setup, onboarding and training.
- Built a technical screening process. The process covered more than 310 candidate profiles and had a 65% acceptance rate.
- Handed daily leadership to product and project managers and stayed responsible for escalations.
- Gave talks and advised companies in Germany and across the EU on remote hiring, candidate fit and building working relationships.

## MVP Factory · Engineering Manager · 2019-05 – 2020-05

- Software development consultancy.
- Managed concurrent client work. On my largest project seven people reported directly to me, four developers, two QA engineers and a designer.
- Gave talks and advised companies in Germany and across the EU on remote hiring, candidate fit and building working relationships.

## Team code review

- I turn recurring feedback on my pull requests into a local agent skill. In a team code review I explained how I use that skill on the next change. I also showed how task-specific guidance can help an agent update a component story using the project’s conventions.

## Communication preferences

- English is my second language and I use it professionally. I’m direct. When I’m frustrated I can sound more certain than I feel. If I say something looks wrong, I’m inviting us to check it together.
- When someone challenges a decision, I want to understand the guideline or trade-off I missed. I’ll explain my reasoning and change my mind when the evidence warrants it. If I still see a risk, I want my objection on record and I respect the decision owner’s call.
- I like to work through a concrete example, separate what we know from what we still need to check, and take responsibility for the next step. When a process gets in the way, I look for a simpler approach.
- If a reviewer questions a variable name, I ask where the convention is documented. I may suggest an alternative standard and explain why it applies. Once the team decides, I move on.
- I switch between Romanian and English depending on the reader. With engineers I use concrete examples and trade-offs. With clients I explain the impact and the decision they need to make.

## Product and QA handoffs

- When two readings of a ticket would produce different behavior, I give the product team an example where the answers differ. I use their answer as the acceptance criterion. Before handing over to QA, I explain what I checked, on which build, and what still needs verification.

# Projects

## Personal projects

- The projects section describes personal projects. Their order doesn’t indicate when I built them. The linked code and tests show how the public projects work. Personal describes the origin of a project. It says nothing about compensation. Some commercial engagements overlapped, including RCKT through Technically Correct.
- When I build a tool for my own work, I like to open source it so other engineers can use it too. I know other people use Scratchpad and PR Nanny. I don’t have a count of individual users or evidence of a company-wide rollout.

## Scratchpad

- I wanted to see what Claude and Codex were doing in separate worktrees and why. I built a shared record of work, decisions and the business rules behind them.
- https://github.com/alexcatdad/scratchpad
- Other engineers wanted single sign-on (SSO) for Scratchpad. I added GitHub OAuth to the dashboard so they could use their GitHub account. I kept independent passkey access. The browser tests cover both sign-in paths.
- When a feature comes back after being removed, an agent can find the original decision, flag the change and point to code worth recovering.
- The Go server embeds a React dashboard. SQLite is the default, with PostgreSQL and AI retrieval optional. Search also works without a model.
- If a client loses the server’s reply, its local queue can retry with the same request identity. The queue encrypts pending captures and persists the project and request identity before sending.
- A bare date used to enter the offline queue and fail later at the server. I moved validation to the CLI so the user can supply a UTC timestamp or omit an unknown time. The regression test checks that a bare date fails before queueing.

## Skills

- I write reusable skills for coding agents. One helps a developer decide where a rule belongs. Another gives agents a way to run builds and tests in a disposable GitHub Codespace.
- https://github.com/alexcatdad/skills
- A successful build can still leave a machine running. The harness checks ownership before deleting a Codespace, verifies cleanup and fails the run if the resource is still there.
- I use synthetic failure cases to test the runner without provisioning a real Codespace. They include a lost response during creation and cleanup that fails after a successful test.

## Agent hooks

- I keep common guidance and hooks for Claude Code and Codex in my dotfiles. One hook catches an agent trying to finish a task while a background job still needs a handoff.
- https://github.com/alexcatdad/dotfiles
- The tests distinguish an unreported job from a job that has already been reported or is monitored. The hook gives the agent one chance to explain how the job will be followed up.
- A separate table of 37 command cases makes changes to the rules reviewable.

## PR Nanny

- Catnap became PR Nanny. I turned my SwiftUI Git dashboard into a read-only macOS pull request monitor because strict review deadlines across organizations made it easy to miss a request.
- https://github.com/alexcatdad/pr-nanny
- A Swift menu bar app and Go helper show my open PRs, individual and team review requests, approvals and CI. The app marks incomplete CI results as unavailable and makes no merge-readiness prediction.
- The monitor works across repositories accessible to one active GitHub account at a time. Switching accounts resets the monitoring baseline.

## Paw Proxy

- A Go CLI that gives parallel Git worktrees unique local URLs and free ports.
- https://github.com/alexcatdad/paw-proxy
- Gives branches checked out in different Git worktrees distinct local names so a browser tab identifies the checkout it is testing. It finds a free port, passes it to the dev server and routes requests to that port.
- Uses trusted HTTPS for local authentication callbacks and proxies WebSocket connections for features such as hot reload.

## Paw

- A retired Go dotfiles manager, superseded by CLI agents.

## My Mac CI

- I had spare capacity on two Macs and a home lab that needed CI. I built a native runner manager so I could keep private workloads local and reclaim the machines when I needed them.
- https://github.com/alexcatdad/my-mac-ci
- A Swift app supervises a Go helper using GitHub Actions runner scale sets. Each job runs in a fresh Linux ARM64 VM via Apple containers. I chose them for faster startup and shutdown and lower resource use than Docker in my setup.
- In a trial, the queue stalled because GitHub reported demand at job completion and sent no update when the VM exited. I separated three things. GitHub sets the target number of jobs, which can stay the same. A finished runner leaves the active count immediately. Its CPU and memory stay reserved until exit, when the scheduler rechecks whether another job fits the available capacity.
- The menu bar shows activity. Pausing a label lets running jobs finish while preventing new starts. The aim is to use fewer hosted minutes without tying up my Macs.

## CI Actions

- I reuse linting, container build and GitHub Pages automation across projects with a similar stack.
- https://github.com/alexcatdad/ci-actions
- I use prebuilt images to cut repeated setup and reduce supply-chain exposure. Each project owns its own release policy.
- The shared workflow uses rootless image builds. For pull requests from forks, it skips remote layer caching and removes cache credentials from the build environment.

## Release Tools

- I wanted one way to sign Apple releases locally across my apps while keeping signing credentials outside CI.
- https://github.com/alexcatdad/release-tools
- A Go CLI coordinates versioning, signing, notarization and publication. Projects supply their own build and test steps.
- A lost response doesn’t prove publication failed. On retry the tool checks the tag commit and release assets before adopting an existing release.

## USB Boop

- I built this read-only macOS menu bar app to sort hundreds of USB cables. It reports the speed negotiated by the device and host. A slow microphone can connect below a cable’s maximum speed.
- https://github.com/alexcatdad/usb-boop
- Uses Swift and IOKit to report negotiated USB speeds and notify users when devices connect.

## MenuBarKit

- A reusable Swift 6 toolkit for consistent macOS menu bar interfaces.
- https://github.com/alexcatdad/menubar-kit
- Extracted tray, status and notification components from Scratchpad and reused them in Paw Proxy, PR Nanny and USB Boop.
- Status has a symbol and a VoiceOver label, and notifications are opt-in. The toolkit uses Swift 6 with strict concurrency.
- A second SwiftUI image disappeared in the menu bar, so the toolkit draws its attention badge into the same template image as its icon.

## Browser OCR

- I wanted to photograph a document and extract its text on phones without built-in OCR, including restricted devices. I built a TypeScript experiment that processes images and PDFs in the browser.
- https://github.com/alexcatdad/browser-ocr
- The library prepares local assets before the user selects the document. The document stays in the browser during recognition. The host app controls how it handles the result.
- The documented target includes Safari on iOS 18 and later. Physical-device and real-photo testing remained open in the cited version.

## EU E-Invoice Canonical

- I kept having to look up invoice standards for accounting and contract work. I built a TypeScript library that maps different XML schemas, including Svefaktura, to one structure for validation and LLM analysis.
- https://github.com/alexcatdad/eu-einvoice-canonical
- The linked registry has 46 detection entries, including six legacy entries and two unverified fallbacks. Coverage varies by format. The parser can distinguish values present in the invoice from values it derives.
- Round-trip tests write sample invoices as UBL and CII and parse them again. For national formats I check that core fields such as parties, line IDs, net amounts, tax and totals survive conversion.
- A separate browser evaluation compares rules alone with rules plus model labels on hand-labelled examples. It tracks line-role accuracy, relation precision and recall, runtime and download size. The main converter keeps imported annotations separate and marks them unreviewed.

## Purrlucent

- Two commercial dashboard projects and my own tools kept bringing up the same need. I wanted lightweight components, control over accessibility and no requirement to adopt Tailwind.
- https://github.com/alexcatdad/purrlucent
- Built with Lit and CSS custom properties, with per-component imports, native form integration, keyboard support and forced colors.
- A color token alone can’t predict contrast on gradients or translucent surfaces. The Playwright check temporarily hides the text to sample the background under it. CI checks Storybook examples in both light and dark themes before merge.
- I published Purrlucent as an open-source component library. npm recorded 3,007 package downloads from 1 November through 15 December 2026.

## Cat Tower

- A tower-defense game in Godot. Seeded random streams make simulation runs reproducible.
- https://github.com/alexcatdad/cat-tower-game
- I replay seeded simulations tick by tick to check fast-forward behavior and fuzz damaged saves to catch crashes and hangs.

## Bored

- A browser roguelite built into my portfolio site. The TypeScript game engine has Playwright coverage for time and persistent progress.
- https://github.com/alexcatdad/alexcatdad.github.io

# Skills

## Experience

- My career spans software development since 2010. The dates of individual roles and projects describe my work in each specialty. My early work was in Flash and web development.
- Paid work includes independent consulting on Go APIs in 2024–2025 and internal CI tools at Conversy (exact dates unknown). I also use Go in personal projects.
- Personal macOS projects include My Mac CI, USB Boop, PR Nanny and MenuBarKit. Paid Swift tenure is undocumented.

## Agentic Engineering

- Claude Code, Codex, MCP (Model Context Protocol), LLM Evaluation, AI Code Review, Workflow Auditing, Agent Orchestration, Tool-Use Design, Human-in-the-Loop Patterns, Structured Reports

## Languages & Frameworks

- TypeScript, JavaScript, React, Astro, SvelteKit, Node.js, Bun, Go, SwiftUI, Python, Shell, Tailwind CSS, Swift

## Backend & APIs

- REST API Design, Database Schema Design, API Contracts, PostgreSQL, Convex, Elysia, Temporal Workflows, CLI Tools, Document Processing

## Architecture & Infrastructure

- Docker, Turborepo, Playwright, GitHub Actions, Woodpecker CI, Homebrew Distribution, macOS Developer Tools, Local HTTPS/Proxying, Cloudflare Tunnels, NixOS, Kubernetes, GitOps, Redis

## Leadership & Process

- Engineering Management, Team Building, Remote Team Management, Agent Workflow Design, Client Consulting

## Engineering practice

- I set up strict CI gates before I write application code. With agent-written changes, my first question is often how much code we can remove. I look for overengineering and tests that establish why we need the extra complexity.
- Before using third-party Storybook guidance, I checked what the vendor supplied and whether it could send data outside the project. I explained which material came from the vendor and which guidance I maintained myself.
