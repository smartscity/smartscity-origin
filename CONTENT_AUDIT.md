# Content and asset evidence

Reviewed: **2026-10-30**. Public repository snapshots were read through the connected GitHub service. The owner supplied the company name, domain, organization, project list, and conceptual positioning. No customer, revenue, adoption, benchmark, company-size, founding-date, or endorsement claims are made.

| Project         | Public evidence                                                                                                                                                                                                                                                                                                                                  | Allowed claims and limitations                                                                                                                                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HyperRaft       | Owner brief plus public Maven Central 0.1.0 parent/client POMs; see numerical refresh below                                                                                                                                                                                                                                                      | Consensus/replication positioning, Java 21 compilation target and published package metadata. Source and performance reports are private; no published throughput or latency claim.                                                                                                             |
| Polarbear       | [README](https://github.com/smartscity/polarbear/blob/main/README.md), [documentation](https://github.com/smartscity/polarbear/blob/main/docs/README.md), [v0.10.12](https://github.com/smartscity/polarbear/releases/tag/v0.10.12)                                                                                                              | Local-first Markdown editing, live preview, Mermaid/PlantUML, GitHub/GitLab document workflows. Published macOS universal DMG and Windows x64 installer. Release availability does not prove complete installed-package acceptance, signing, or notarization.                                   |
| QualitySphere   | Owner's brief; no confirmed public canonical product repository                                                                                                                                                                                                                                                                                  | Engineering quality and integration-testing project introduction. No claims of implemented scheduling, JUnit integration, AI analysis, or MCP. The workflow is educational.                                                                                                                     |
| Polarbear Vocab | [README](https://github.com/smartscity/polarbear-vocab/blob/main/README.md), [architecture](https://github.com/smartscity/polarbear-vocab/blob/main/docs/architecture.md), [user guide](https://github.com/smartscity/polarbear-vocab/blob/main/docs/user-guide.md), [v0.3.2](https://github.com/smartscity/polarbear-vocab/releases/tag/v0.3.2) | Separate offline-first vocabulary application: collections, CSV import, four-option practice, mistakes collection, history/statistics, native offline speech, English/Chinese UI. Public release artifacts are macOS only. No SRS, due-date queue, streak, App Store, or shared-codebase claim. |

## Names and licenses

The public product name is **Polarbear Vocab**. The architecture documentation names its knowledge component **Polarbear Lexicon**. `VocabProbe` is not used as the public product name. Polarbear and Polarbear Vocab are separate repositories and apps; documented macOS integration does not make them one application.

Polarbear provides [LICENSE-MIT](https://github.com/smartscity/polarbear/blob/main/LICENSE-MIT) and [LICENSE-APACHE](https://github.com/smartscity/polarbear/blob/main/LICENSE-APACHE), with `MIT OR Apache-2.0` in the README. Polarbear Vocab's [Cargo.toml](https://github.com/smartscity/polarbear-vocab/blob/main/Cargo.toml) declares MIT, but a root license text was not found and GitHub license metadata was null. The portal states this limitation rather than declaring a complete license audit.

## Snapshot policy

`src/data/projects.ts` contains the reviewed release versions and verification date. No GitHub request occurs during page views or normal builds. Missing stars and download counts are omitted. Updating the snapshot requires checking public sources and changing the audit date along with the registry. Reproducibility therefore does not depend on API availability. Snapshot versions may age; the release buttons always link to the repository's release list.

## Assets and demonstrations

- `public/images/smartscity.png`: downloaded from the [Smartscity GitHub avatar](https://avatars.githubusercontent.com/u/33078493?v=4), as requested by the owner. Used as the organization identity, not as third-party stock art.
- `NetworkArt.astro`, `ProjectArt.astro`, and `public/images/social.svg`: original code-native SVG/CSS illustrations created for this portal. They are not screenshots of shipping applications.
- `public/images/social.png`: raster export of the original SVG for social metadata compatibility.
- Lucide icons are distributed under the ISC license through `lucide-react`; upstream license files remain in installed package metadata.
- No third-party screenshots or fonts are fetched by visitors. System fonts are used. Cloudflare Web Analytics is the hosting-injected external script described in the analytics update below.
- All interactive demonstrations are labeled illustrative. Word examples are authored local sample text; no user data is sent to a server.

## Corporate identity and privacy review — 2026-10-30

The owner supplied 必赢科技（北京）有限公司 as the legal entity for this brand, confirmed registration region 中国大陆 and authorized public use of liyunlong@smartscity.com in response to the request for a receiving mailbox. These facts are recorded as owner attestations, not independent registry or mail-delivery verification. The requested English translation, Biying Technology (Beijing) Co., Ltd., is labeled as a reference translation; Organization `legalName` remains Chinese. No representative name, registration number, capital, founding date, business address, telephone, D-U-N-S number or registration document is published. The unsupported registered-trademark symbol has been removed.

At the 2026-10-30 review, source inspection and the live homepage DOM showed local assets, inline/bundled site scripts, no analytics integration, no contact form, and no external iframe. The application stores only the theme preference in local storage; demos retain transient state. Privacy text distinguishes these behaviors from hosting request processing and external email/GitHub destinations. This is not an audit of Cloudflare account-wide logging, cookie challenges or the user's email service. The task does not change DNS or mailbox settings. Remaining company checks are tracked in `COMPANY_IDENTITY_TODO.md` and `docs/APPLE_DEVELOPER_READINESS.md`.

## Remaining project evidence

Public HyperRaft technical documentation and approved benchmarks, QualitySphere documentation and license, the Vocab standalone license text, and installed-product acceptance evidence remain outside the portal's verified public facts. Never replace missing evidence with inferred capabilities from private files or similarly named repositories.

## Public numerical specifications — 2026-10-30 refresh

The visual redesign references Apple's broad use of white/neutral surfaces, generous space and large typography. All SVG artwork and CSS are original; no Apple branding, fonts, product images or proprietary assets are reused.

- HyperRaft: the official Maven Central [parent POM](https://repo.maven.apache.org/maven2/com/smartscity/hyperraft-parent/0.1.0/hyperraft-parent-0.1.0.pom) and [client POM](https://repo.maven.apache.org/maven2/com/smartscity/hyperraft-client/0.1.0/hyperraft-client-0.1.0.pom) returned HTTP 200. They establish version 0.1.0, Java compilation target 21, and an Apache-2.0 license declaration. Parent SHA-256: `2ddcc01c401d5bc3728283e47917a2f241431eb38c2dea65a5391272c595c1bc`; client SHA-256: `7ece77b325a47feea74c8d61cb152f605f9ecd62c87ed2fb4520296a2020b06a`. This supersedes the earlier absence of public package evidence, but is not JAR execution or performance acceptance. Source and benchmark reports remain private and are not published by this refresh.
- Polarbear: the [official README](https://github.com/smartscity/polarbear/blob/main/README.md) documents 3 editing layouts, Mermaid/PlantUML (2 diagram languages), and GitHub/GitLab (2 providers). [v0.10.12](https://github.com/smartscity/polarbear/releases/tag/v0.10.12) provides 2 desktop release targets, macOS and Windows. These are supported feature counts, not measured productivity gains.
- Polarbear Vocab: the [README](https://github.com/smartscity/polarbear-vocab/blob/main/README.md) and [user guide](https://github.com/smartscity/polarbear-vocab/blob/main/docs/user-guide.md) document 4-choice exercises, 30-day statistics, 10/20/50-word sessions, 4 playback rates (0.5×/1×/1.5×/2×), and Add/Update/Replace CSV modes. The portal does not imply ownership or redistribution rights for third-party datasets.
- QualitySphere: no public canonical implementation or capacity evidence was found. No artificial KPI, throughput, or feature-count metric is added.

Each rendered specification links its source on the project detail page. No private benchmark figures, private artifact downloads, or comparisons with similarly named third-party HyperRAFT products are included. A green verification workflow alone never establishes measured performance.

Owner decision on 2026-10-30: do not publish HyperRaft experimental performance figures; show public specifications first and wait for a formal performance report. No TPS, latency or codec-comparison values from private reports are checked into this portal.

## Digital city narrative — 2026-10-31

The owner-approved five-district narrative maps Polarbear to a library, Vocab to an academy, HyperRaft to an exchange, QualitySphere to an observatory and Polarbear Memory to an archive. Buildings, roads, sample notes and context packets are original illustrations, not screenshots, deployed smart-city infrastructure, live metrics or asserted product dependencies. Memory is presented as a concept pending public source verification. No claim of two shipping Agent integrations or a million-TPS target is published. Existing verified project specifications retain their sources and original review date.

`CityScene.tsx` constructs the architectural models from original geometry; `digital-city.svg` is an original no-WebGL poster. No third-party 3D models or generated concept art are shipped. Three.js is MIT-licensed; React Three Fiber is MIT-licensed. GSAP is used under its distributed Standard License. Dependencies and their exact resolved versions are recorded in the lockfile.

## Brand palette and English display — 2026-10-31

At the owner's request, the logo's forest green now anchors the city environment, glass, terrain, interface accents and mint lighting; warm limestone buildings preserve visual contrast. English visible copy uses Biying Technology and the existing reference translation Biying Technology (Beijing) Co., Ltd., including About, Contact and the shared footer. The language switch reads Chinese in English pages. This display change does not assert a registered English name: the canonical legal name remains unchanged in the identity model and JSON-LD, and the full company panel retains the English translation note.

## C2 Docs and Blog — 2026-11-12

Three owner-supplied Chinese method articles (`retry-budget`, `rollback-state`, `failover-dependencies`) were adapted from the company C2 handoff, retaining their full arguments, illustrative-example qualifications, and references. Complete English counterparts share IDs and source revisions. The portal adaptations are marked published in the content collection after editorial review for public claims; this flag is build eligibility, not proof of production deployment. Company source files were read-only and remain owned by the company planning repository.

- AI Agent Reliability: three service guides describe preparation, agreed responsibilities, evidence and report use. They do not publish the still-under-review competitive comparison, promise automated coverage, or invent CLI/API availability.
- Starter / ID: the public repository's default `master` contains only the old introduction. Its public `main` commit `6e60f068d7f5c12e51ad77512384323e517dcb5d` exposes the README, ID user guide, compatibility guide, executable sample instructions and sample Java source. Those exact files were fetched through GitHub and used for three docs. This is an unreleased `0.1.0-SNAPSHOT`, not a Central release. Expected sample output is derived from source, not measured in this task. No private local-only API or performance result was copied.
- HyperRaft: retain the existing public 0.1.0 POM evidence boundary. A metadata-reading command is explicitly not a cluster quick start. No private implementation detail, experimental result or report is exposed.
- QualitySphere: local implementation documentation was inspected for ownership but is not public-release evidence. The public page remains an introduction and evaluation contact path; no private install commands, Runner endpoints, GitHub credentials or reports are reproduced.
- External article references were opened on 2026-11-12: AWS timeout/retry guidance, Kubernetes Deployment rollback, and Google SRE overload. They support the limited attributed mechanisms, not claims of customer results.

The collection's search attributes contain only eligible public content in the page language. There are no local filesystem paths in public prose, no hidden draft index, no subscription, and no form submission. Company email remains the single source in `company.ts`.

Follow-up directory decision: the owner confirmed HyperRaft, QualitySphere and ReconSphere as core engineering products. The homepage and Docs core catalog now reflect those three; existing ecosystem/project URLs remain. Agent Reliability is a separate service entry, and Starter stays under other components. ReconSphere's owner-confirmed direction is reconciliation and financial observability at design/architecture-review stage; the portal exposes no private design details, installation commands or implementation claims.

The three Blog covers are original code-native SVG illustrations with English editorial headlines and localized alt text on article pages. They illustrate retry branching, code-versus-state rollback and shared failover dependencies, not customer systems or measured results. PNG exports supply social-preview metadata. The English articles remain the default experience; the full Chinese counterparts remain available through the locale switch.

## Web Analytics — 2026-11-12

The owner authorized enabling Cloudflare Web Analytics for daily traffic and geographic/referral reporting. Pages owns beacon injection; no duplicate application snippet or credential is committed. The bilingual privacy notice now describes the analytics behavior. CSP allows the specific Cloudflare script and reporting origins while retaining other restrictions. Source: [data collection](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/) and [dimensions](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/). Visits are not deduplicated people; enabled settings, deployed script delivery and successful beacon requests require live verification. Earlier no-analytics observations above are historical.

## Contact composer — 2026-11-13

The owner chose a local-only email draft flow: visitors enter context and review/send in their own mail application. The site does not send or store messages and does not verify the sender mailbox. The original green illustration and separated business/open-source paths are informed by [Linear contact](https://linear.app/contact). No response-time promise or spam-prevention guarantee is made. See [delivery record](docs/delivery/contact-form-2026-11-13.md).

## AI Agent article pair — 2026-11-13

The owner explicitly supplied and authorized publication of `ai-agent-reliability-assessment` and `ai-agent-cross-system-investigation` from the company C2 editorial handoff. The portal retains the complete Chinese arguments and provides full English translations, shared stable IDs, localized captions/alt text, paired routes, related Docs and contact links. Source revisions contain the source Markdown hash prefix; company source files remain unchanged. Existing three articles remain published with reciprocal related links.

The report overview, excerpt, logo and two English diagrams are owner-supplied assets. Original PNG/SVG files are retained intact; responsive report derivatives are uncropped. The report HTML and its CSS/logo dependencies are copied together, with `noindex` added to the fictional standalone sample. New list/social covers are original SVG illustrations and PNG exports. Entire article-preview screenshots are not shipped as article bodies.

All report figures are fictional samples, not customer discoveries, retry-task results or measured product capabilities. Diagram captions preserve task-scope and verified-integration limitations. The proposed assessment method does not assert that all checks, tool connections or orchestration capabilities have shipped. The technical reference links (AWS timeout/retry guidance, Prometheus range-query API and OpenTelemetry traces) were reopened on 2026-11-13; they support the attributed mechanisms only.

## About strategy house — 2026-11-13

The owner requested the company strategy house from the company-planning chat for About. The source is the approved r4 visual in `biying/docs/company/01-strategy/assets/strategy-house.svg`; the Chinese copy is byte-identical (SHA-256 `73a80a20abe0998f90591b1f4ed24f4b0afd4e7e7db51a128dba5e4e6717f6dc`). The English adaptation preserves its geometry, palette and mission/vision/pillars/foundation structure with translated typography. Company planning files and the frozen baseline are unchanged.

Both About pages include localized explanatory text and a native full-size SVG link. The three pillars describe strategic direction, not universal service availability or implemented automation. Specific product evidence boundaries remain on existing product and Docs pages. No private commercial plan, internal resource assumption or new product capability claim is added.

## Enterprise agents and specialist applications — 2026-11-14

The owner explicitly changed the company-level direction to enterprise agent enablement, retaining reliability and engineering quality as specialist applications. The company-planning repository owns the r5 strategy; `docs/company/07-portal/agent-strategy-handoff.md` is the handoff authority. Its confirmed root direction is distinct from the proposed capability/application branches, which remain under review and are labeled accordingly in the public strategy figure and caption. Internal budgets, business targets and the full operating plan are not copied into the portal.

Homepage, About, default metadata, social preview, library introductions and contact task prompts now align with the enterprise direction. Customer copy explains task inputs, responsibilities, deliverables and pilot acceptance. Development status is consolidated on About: the internal five-role workbench and connected workflow are owner-reported implementation evidence, not independently rerun in this portal task. Configurable roles, provider options, knowledge management and capability assessment remain under development. No client count, ROI, SLA, universal autonomy, completed SFTP delivery or private benchmark is asserted.

The two complete Chinese and English company-authored articles, `enterprise-agent-teams` and `governable-agent-expertise`, retain methodological examples, task-version and adoption limits, and human accountability. Portal adaptation changes metadata, localized routes and figure markup, not their technical argument. The same paired-source hash identifies each bilingual revision. Their `published` status is route eligibility, not deployment evidence. Existing five articles keep their routes and remain discoverable under reliability topics, with reciprocal links to the new enterprise-agent methods.

The English r5 strategy tree and two article method SVGs are copied from the supplied sources; they depict strategy and methods, not production integrations or customer results. New list/social covers and the enterprise social image are original code-native SVGs with PNG exports. Public product claims and release evidence are unchanged: the owner-provided local implementation status in the strategy handoff does not independently establish public package or product acceptance.

## Agent Team showcase — 2026-11-17

The owner supplied the Digital Workforce narrative, the distributed SFTP case, an approximate two-day core engineering window and approximately USD 100 AI/API execution cost. These are presented as **project-owner estimates**, not a public benchmark, independently audited schedule, invoice total or total commercial project cost. The owner explicitly accepted retaining the latest evidence boundary: final independent CQO acceptance and the delivery package remain pending. Result panels therefore do not render a quality-verification PASS or claim completed commercial delivery.

Read-only inspection of Agent Team's role definitions, skill catalog, digital employee guide, local-stage policy and latest SFTP recovery record informed the model. No private reports, source code, local paths, credentials, runtime IDs or artifacts are copied into public output. Role names match the existing role vocabulary; Engineer and the curated skill examples illustrate the requested product model rather than advertising a live roster. The architecture illustrates the owner-requested distributed target and does not assert accepted multi-node/cloud behavior. Timeline phases explain the workflow and are not an audited daily log.

Skill v1.3 / +2.8% and employee version progression are illustrative, clearly labeled and centrally configured. Installing a skill is not proof of proficiency; a candidate improvement still requires review. No automatic training of foundation model weights, universal efficiency multiplier, measured intelligence increase or production SLA is claimed.

All diagrams are original SVG / HTML / CSS. No new third-party imagery, fonts, video or runtime service is added. The showcase reuses the installed GSAP dependency. Publication remains separate from this local implementation.

Owner follow-up: use the actual local Agent Team interface as a reference and show employee skills as a tree. The observed UI distinguishes general skills, organizational knowledge and specialist skills; its API returned `Failed to fetch`, so no new live employee-installation or SFTP acceptance claim is inferred. The showcase uses that hierarchy with explicit illustrative assignments and native radio/details controls. Four owner-project employee PNGs (CSO, CPO, Architect, CQO) are reused from its web assets and optimized to small, lazy WebP images by Astro at build time. The Engineer keeps an abstract mark; the first-screen core remains abstract. No screenshot containing a private mission identifier or incomplete live record is published.

## Evidence-led moat screen — 2026-11-17

The owner explicitly requested a moat screen bounded by existing evidence. Read-only review of the owning Agent Team `docs/moat.zh-CN.md` (proposal and November 14 snapshot), `docs/digital-employees.zh-CN.md` and the November 17 SFTP recovery record supports owner-reported foundations: versioned methods, experience archives, and execution/acceptance records. Public copy labels its provenance as project-owner records. These are not independently verified public implementation results. No private record, internal sample count, source path or customer material enters the page.

The complete delivery–learning–delivery loop, cross-project reuse gains and commercial advantage remain unproven in the reviewed evidence. The new section marks the proof path as pending and retains pending independent SFTP acceptance. Its dashed connectors illustrate a validation path, not completed milestones, automatic learning or a measured business moat. No ROI, competitor ranking, network effect, model training or exclusive-data claim is made.

## Plain-language positioning and AI ecosystem — 2026-11-17

The owner requested customer-facing copy that quickly explains a solo operator leading an AI team and speaks to limited hands, repeated explanations and rework. Homepage marketing sections and Agent Team scene headlines now lead with concrete jobs (planning, development, testing) and human decisions. Company strategy diagrams, articles and About status remain unchanged. Display role titles are plain-language descriptions of the existing role IDs, not new runtime roles. No staffing replacement, guaranteed cost reduction or unattended company operation is promised. The SFTP cost, owner provenance and pending acceptance, illustrative skill/version labels and unproven cross-project gains are retained.

The ecosystem explanation uses utilities as an analogy for underlying model capabilities. Named AI applications are acknowledged as useful products in their own right; the page does not claim that competitors only chat. Reviewed first-party sources: [ChatGPT](https://chatgpt.com/overview/), [Claude Cowork](https://claude.com/resources/guides/claude-cowork-product-guide/product-overview), [Kimi API](https://platform.kimi.com/docs/get-api-key), [Alibaba model services](https://help.aliyun.com/zh/model-studio/what-is-model-studio), and [Doubao assistant API](https://docs.volcengine.com/docs/ark/doubao-assistant?lang=zh). These support the distinction between capabilities/APIs and user-facing products; they do not prove Smartscity integrations.

Read-only inspection of the owning project's adapters found Codex/OpenAI Responses and Claude adapter paths. Source presence is not live integration acceptance. No all-five compatibility, seamless interchangeability, provider partnership or unsupported integration badge is published. The relationship panel explicitly says available services must be confirmed for the current version. Model vendors can both supply capabilities and compete through their own applications; Smartscity's proposed differentiation must be demonstrated on specific workflows.

## Business showcases — 2026-11-18

The owner supplied a conversation describing Case 1 (business reporting) and Case 2 (APEC / Indonesian mining lead to short videos); the pasted attachment did not contain the original HTML. The portal reconstructs these as local review concepts. No account/session metadata from the pasted conversation is included in source or public artifacts.

The linked user/admin UE chat and local workspace stylesheet informed the light work area, quiet green accents and conversation/deliverables presentation. The mockup is illustrative, not a screenshot or verified live session. The news claims remain unverified user-supplied leads; no speaker, employment figure or company withdrawal is asserted as fact. Candidate tags have no verified trend ranking. The weekly-report figures are fictional. The customer acquisition path has no claimed revenue or conversion results.

Video panels are storyboards, with optional device-dependent browser English narration. No finished video, Jianying connection, account authorization or platform publishing is claimed. Approval and publishing controls operate locally only. Case 1 is a static reconstructed report example, not the unavailable original interactive HTML. Local review does not authorize deployment or source publication.

### Parallax follow-up — 2026-11-19

The owner preferred the second Cloud version's parallax treatment. The GitHub connector reported `smartscity/smartscity-agent-showcase` empty when fetching `case2.html`; the original could not be recovered. The current revision is an interpretation of the supplied narrative and feedback, not a claimed reproduction of the unavailable file. New visual layers are code-native illustrations of the same unverified lead, research method and storyboard concepts. Existing factual and integration boundaries remain unchanged.

### Short-video phone mock — 2026-11-19

The owner requested a Douyin-like viewing preview including creator placement, topic tags and social actions. The phone uses an original SVG mining landscape, illustrative captions, a fictional Smartscity creator identity and explicitly fictional interaction counts. `#印尼` and `#APEC` are candidate tags, not verified trending terms. Local like/save/follow controls and comment/share sheets do not contact a platform, send messages or establish a real account. Twelve-second playback is a silent storyboard animation, not a finished video. This is a style approximation, not a claim of exact current Douyin interface parity.

### Narrated MP4 assets — 2026-11-19

The owner corrected the silent storyboard delivery and explicitly requested Chinese/English videos with a language toggle. Two original 720×1280 illustrated videos now include synthesized Mandarin (Tingting) and English (Samantha) narration, caption text and slow camera movement. The Chinese asset is about 29 seconds and the English asset about 25 seconds. These are actual encoded videos with AAC audio, not browser speech or silent timers. The landscape is an illustration, not footage of a real mine. Narration preserves the evidence-gap warning and does not turn the supplied news lead into a verified report. No news footage, actual meeting recording or verified platform trend data is introduced.

### Neural voice auditions — 2026-11-19

The owner accepted generic warm, natural female voice auditions after the request to imitate a named person was declined. The two short samples use standard Microsoft neural voices (zh-CN-XiaoxiaoNeural, rate -8%; en-US-JennyNeural, rate -7%) through edge-tts, with no real-person reference audio, voice cloning or identity claim. Sample wording and settings are recorded in `public/audio/showcase/auditions.json`. The tool's primary reference is https://github.com/rany2/edge-tts. Only the deliberately authored, non-sensitive audition text was sent for synthesis. Portal playback uses local MP3 assets, not an external runtime service.

The owner requested audition first, then final publication in the portal Showcase. These samples are available for local voice review; full-video replacement and public release await the owner's voice preference. This is a sequencing choice from the user's request, not an additional deployment permission requirement. Earlier full videos remain available with their prior narration until the chosen voice is applied.

## Case 3: agent product introduction — 2026-11-19

The owner requested a third case using two supplied portrait photographs and pages from the referenced short-video operations chat. Both photos are used as supplied visual material, without lip synchronization, identity attribution, voice cloning or a testimonial. Standard synthetic female voices are HsiaoChen (Chinese) and Jenny (English); subjective naturalness and the requested voice quality require listening approval and are not established by encoding checks.

The referenced chat was read, then its owning short-video operations record and screenshots were inspected. The included member dialog and video review screen record actual project UI as of November 19. Neither contains a visible private task identifier, balance or account name. The product screen is Chinese in both films and is labeled as a screen record, not a translated English implementation. Other workflow cards are labeled illustrations. The film describes organizing roles, materials, deliverables and human review; no guaranteed audience growth, cost reduction, independent research success, native Jianying integration or universal autonomous publishing is claimed. External publishing remains subject to authorization, review and actual integration availability. The portrait and screenshot reuse is authorized for this requested draft; this task has no commit, push or public deployment instruction.

## Cross-border commerce pilot and brand film — 2026-12-20

The owner authorized showing the supplied HP50 product video (13.3 mm revision), pickleball dink teaching draft and Smartscity brand introduction on the company website. The content is a pilot and supplied video material, not proof of sales, conversion, publishing, a brand partnership, or independently verified product performance. The original video languages are retained (English product and teaching videos, Chinese brand film), shared across locale routes; the navigation and surrounding text are localized. No new business performance figures are claimed.

The owner confirmed public distribution of the HP50 film including its soundtrack on the website and in the repository. The tutorial credits Kevin MacLeod for Meditation Impromptu 01 under CC BY 4.0, with excerpt and volume changes disclosed. The 83-second Mandarin introduction uses the accompanying Chinese subtitles converted to WebVTT.
