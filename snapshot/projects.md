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
