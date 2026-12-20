# Architecture

## Rendering and ownership

Astro generates the English and Simplified Chinese route trees at build time. The default root redirects to `/en/`. `SiteLayout.astro` owns document metadata, theme preference and observer setup. `SiteHeader.astro` owns responsive navigation and its dismissal behavior; `NavGroups.astro` renders the same localized grouping for desktop and mobile. Primary content is server-rendered and remains readable without JavaScript. There is no database, application backend, CMS or runtime product API. Cloudflare Pages injects its Web Analytics beacon at deployment; aggregate traffic and performance reporting is owned by Cloudflare, not application state.

`projects.ts` is the source of truth for canonical project identity and reviewed metadata. Shared language strings live in structurally matched JSON dictionaries. Each product has its own bilingual positioning and capability copy; no text is derived from a live visitor request. New projects are generated from the registry.

CSS owns presentation and ambient SVG animation. Motion is used only for vocabulary transitions. React hydrates demonstrations when visible. The homepage additionally lazy-loads the WebGL city described below, with GSAP camera transitions and no animation-driven React state loop. The continuous hero animation pauses offscreen and when the document is hidden. Reduced-motion preferences disable ambient CSS animation and Motion transitions.

## State model and pattern decisions

| Problem                                | Choice                                           | Reason                                                                                                         |
| -------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Raft teaching steps and commit meaning | Explicit finite state model in `src/lib/raft.ts` | One owner determines log presence, majority acknowledgment, and commit index. The view cannot commit directly. |
| Shared project presentation            | Data-driven page composition                     | Stable page structure with real project-specific visuals and localized content. No class hierarchy needed.     |
| UI demonstrations                      | Independent React islands                        | Each island owns its transient state. No shared store or event bus.                                            |
| External GitHub data                   | Reviewed checked-in snapshot                     | Reproducible builds, graceful absence of metadata, no runtime API failure or credential exposure.              |
| Theme preference                       | Browser adapter in layout                        | Storage errors fall back to an in-memory choice. System preference is followed until an explicit override.     |

The Raft model assumes one fixed leader, one current-term entry, and three healthy nodes. Append is not commit. Step two exposes a replicated majority; step three advances the leader commit index and illustrates propagation and the remaining follower catching up. Elections, previous-term entries, persistence, retry, partitions, and real replication are outside this pedagogical model. It is not a protocol implementation or a benchmark.

The quality flow is explicitly conceptual, not a claim that QualitySphere has implemented scheduling. The editor and vocabulary demos use local illustrative data, never a real product session.

## Security and lifecycle

`src/data/company.ts` owns corporate identity and source/confirmation metadata. Optional facts are absent until publication-approved; no generic placeholder is rendered. `CompanyDetails.astro` projects the same values into About, Contact and the global footer, while `organizationData()` projects them into JSON-LD. The Chinese legal name remains canonical in the identity model and JSON-LD. English pages display the reference English translation, with its translation status explained in the full company details. Chinese pages display the Chinese legal name. This small immutable data model and shared rendering component need no service, database, inheritance hierarchy or global client store. JSON-LD serialization escapes `<` to prevent script termination by content.

Corporate routes reuse existing project data and locale dictionaries. Contact includes a local draft composer that encodes a fixed-recipient `mailto:` subject/body and offers a clipboard fallback. Visitors review and send in their own email client. There is no website submission request, message storage, sent-success state or backend. The source provenance remains in build-time code; only intended public values are rendered. Development checklists are not Astro routes and contain no private registration documents.

Product components create no sockets, queues, or background network requests. The hosting-injected Cloudflare analytics beacon independently sends traffic and performance measurements. The city owns a visibility-scoped render loop and bounded GSAP transitions. Browser event handlers belong to the document lifetime; the site uses normal document navigation, not a persistent SPA router. SVG text and project content are build-time trusted constants. User input is rendered as text through React, never as HTML.

Cloudflare `_headers` supplies MIME, framing, referrer, capability, and CSP restrictions. Astro emits per-page enforcing CSP metadata, and the build generates SHA-256 hashes for inline scripts across every generated route into `dist/_headers`. Scripts do not allow `unsafe-inline` or `unsafe-eval`; inline styles remain allowed for existing animation and hydration behavior. Local scripts and Cloudflare analytics are allowed, with connections limited to same-origin and the analytics reporting origin. Objects are blocked. The generated header fails the build if a line exceeds 2,000 bytes. Browser tests verify injected scripts and event handlers are blocked while the bilingual contact composer works. Hosting header enforcement still requires deployment verification.

## Final review

No state is shared across project demonstrations. Public claims are separated from pending project introductions. The registry does not leak private repository contents. Hosting, DNS, publication, and source push remain distinct operations. Automated checks cover the teaching invariant, locale routing, rendered pages, accessibility, navigation, and actual browser interactions; these tests do not validate the underlying products themselves.

## Brand visual system and documented specifications

The presentation uses warm white or forest-green surfaces with logo-derived green and mint accents and system typography. The homepage hero is now the original procedural 3D city described below; the older software-tile SVG remains available as an unused component. It does not use Apple logos, product images, fonts or copied assets. The existing observer owns visibility: continuous graphic motion pauses offscreen and when the document is hidden; reveal movement runs once on entry. Reduced-motion preferences disable both ambient and scroll-linked effects. Core text never fades below accessible contrast.

| Problem                                              | Pattern decision                                                          | Reason                                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Consistent factual numbers on cards and detail pages | Reuse the typed project registry and a shared `ProjectMetrics` projection | Each number includes bilingual meaning and a public source URL; views cannot invent values.            |
| Motion visibility and lifecycle                      | Reuse the document-owned IntersectionObserver and CSS timelines           | SVG motion retains its document observer; the city owns its separate render lifecycle described below. |
| Benchmark disclosure                                 | Separate public specifications from unpublished experiment results        | Package availability and feature counts do not establish throughput, latency or capacity.              |

Private HyperRaft experiment results are not included in the generated site or repository. They require explicit authorization and a report that states workload, source revision, machine, topology, measurement window and limitations. Existing product demos keep their original state owners and semantics.

## Digital city — 2026-10-31

The homepage now uses an isolated `CityExperience` React island. Its server-rendered title, poster and project links remain usable without JavaScript. `CityScene` is dynamically imported after hydration, so Three.js and GSAP are not dependencies of product or corporate routes. WebGL 2 failure or a lost context leaves the poster and HTML navigation available. There are no remote models, fonts, textures or runtime product APIs.

| Problem                             | Pattern decision                           | Owner and invariant                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview, focus, tour and expansion | Explicit reducer                           | `city/model.ts` resets expansion when changing buildings; a tour ends at overview.                                                                                        |
| Camera and animation                | Single rendering adapter                   | `CameraRig` exclusively controls camera position, target and zoom; GSAP timelines are killed on replacement/unmount. No React state updates per frame.                    |
| Model resources                     | Component composition                      | Procedural architecture merges box geometry by material, disposes generated geometry/textures on unmount, and uses instanced signal particles.                            |
| Visibility and motion               | Scoped browser adapter                     | The island owns media, visibility and intersection listeners; reduced motion skips camera/roof transitions, user pause stops ambient movement, offscreen rendering stops. |
| Product content                     | Existing registry plus bilingual narrative | Existing specifications and links remain in the project registry. City copy is a metaphor, not evidence of deployment or product dependencies.                            |
| Editing sample                      | Independent local component                | The library sample owns its draft and three layout modes. It is plain text, never injected HTML, and is not saved or transmitted.                                         |

The first implemented city includes five selectable buildings, a manually advanced guided tour, camera transitions, a library roof cutaway with three editor layouts, and an illustrative Memory context assembly. Existing Raft and other product demos keep their original scope. There is no free-flight camera, automatic scroll tour, new election simulator or live telemetry. The Memory district is an owner-supplied concept and links to Contact, without inventing a repository or verified integration count.

The renderer uses WebGLRenderer and React Three Fiber 9 for React 19. The DPR cap is 1.5, with a decrease to 1 after sustained slow frames while moving. Continuous particles invalidate demand frames only when visible and motion is enabled. Shadow maps update once for the static scene and are refreshed for library expansion. Physical-device performance targets are not acceptance results; browser emulation does not establish real phone frame rate. Public performance figures remain deferred.

## Docs and Blog — 2026-11-12

`src/content.config.ts` defines a versioned Markdown collection. Stable content IDs and locale pairs own editorial identity; section, product, version, source revision, and order own reading navigation. `src/data/projects.ts` owns the documentation product catalog and the pinned Starter source fact. `src/i18n` owns shared interface text. Only `published` entries pass `selectPublished`; draft/review bodies never enter generated routes, lists, related links, or search attributes. Missing translations, mismatched translation revisions, duplicate IDs, and dangling related references fail the build. A single version is shown as metadata; no empty version selector is offered.

| Problem                    | Pattern decision                                   | Ownership and reason                                                                                                           |
| -------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Public content eligibility | Pure publication policy plus Astro content adapter | One function filters and validates before any public projection; no parallel route/search rules                                |
| Docs and Blog reading      | Data-driven template composition                   | Shared article layout, headings, sources, pagination and contact; no inheritance or CMS                                        |
| Full-text search           | Document-scoped progressive enhancement            | Search owns query/type/product/topic, reads only public SSR content, updates URL, performs no network request or storage write |
| Code copy                  | Clipboard adapter with explicit failure            | Actual clipboard success is required for the success message; denied access offers manual selection                            |
| Inquiry                    | Reuse company identity and mailto                  | The shared component adds the reading title and canonical URL; no fake submitted state or backend                              |

All headings and reading content are static HTML. Native details expose navigation/TOC on mobile; tables and code scroll independently. Search controls appear only after enhancement; without JavaScript the selected section's full list and article links remain readable. Normal full-page navigation owns event-handler lifetime; there is no global store, timer, worker, or event bus. Inputs never become HTML. Existing city state and demo semantics are unchanged.

Final review: SiteLayout only gains navigation destinations. Search, editorial policy, and clipboard behavior remain outside its responsibilities. The implementation does not execute product examples, publish private reports, or create an assessment automation API. Website checks establish website behavior only.

## Illustrated Agent articles — 2026-11-13

Two additional bilingual method articles reuse the existing publication policy, stable content IDs, related-reading projection and local full-text search. The Markdown files own localized prose, figure captions and alt text; shared English assets live under `public/images/blog/agent-articles/`. Native linked figures provide full-resolution images and a selectable-text report without client state, dialogs or a new runtime dependency. Responsive WebP derivatives preserve the complete report image; SVG diagrams remain vector assets. `coverInArticle` lets image-led articles use editorial list/social covers without duplicating them before the opening report figure. Existing articles retain their covers.

The reading template owns `BlogPosting` metadata derived from the same published entry, passing it through a head slot in SiteLayout. It records the real editorial update date, language and canonical URL; it does not invent a historical publication date. The standalone English report preserves its dependencies and fictional-sample disclosure and uses `noindex`; it is an illustration, not a customer finding or an automatically generated assessment. No new service, shared state or detection integration is introduced.

## About strategy house — 2026-11-13

`StrategyHouse.astro` composes a localized static figure with native linked enlargement and a native details text alternative. The approved Chinese SVG and translated English SVG live in `public/images/company`; accessible prose and interface labels live in the shared locale dictionaries. The component owns no client state, listeners or external dependencies and preserves no-JavaScript reading. It presents the company strategy without changing the company identity model or product registry.

## Grouped global navigation — 2026-11-14

The brand links home. Products, Resources and Company are native disclosure groups, with a separate Contact action. Product names reuse the project registry; shared labels stay in the bilingual dictionaries. Resources retains Docs, Blog, GitHub and the engineering section. No content route or product claim changes.

Native `details` owns open state and exclusive group selection, preserving keyboard and no-JavaScript navigation. Header-scoped enhancement adds mouse hover, Escape, outside-click and focus dismissal, link selection cleanup, and viewport-change cleanup. Desktop and mobile share the same group composition without a global store or React dependency. CSS owns panel transitions and reduced-motion behavior.

## Enterprise agent direction — 2026-11-14

`EnterpriseWork.astro` owns the localized, static homepage introduction, shared capability model and bounded-pilot preparation. `EnterpriseReading.astro` selects the two enterprise-agent articles through the existing publication policy; `AgentProgress.astro` keeps the development-status explanation on About. None introduces client state, external services or a new runtime dependency.

`StrategyTree.astro` presents the company-owned r5 English SVG with bilingual semantic text, a design-status caption and a native full-size link. The prior reliability strategy remains available inside a clearly labeled historical disclosure; its original assets are retained. Company identity and product evidence stay in their existing registries.

The digital city is a specialist exhibit below the enterprise introduction. Its heading is now level two, and its existing React island loads when visible; district interactions, illustrations and product facts retain their scope. The below-fold poster loads lazily.

The content schema adds `enterprise-agents` as a focus area and topic. Library filters include that area without adding a fictitious documentation product or empty catalog card. Existing article routes remain stable, with reciprocal related links. Shared English diagrams have localized captions and alt text, while editorial covers provide list and social previews. Public pages do not import company operating plans or agent credentials.

## Reading inquiry continuity — 2026-11-14

`ReadingContact.astro` now links to the same-locale Contact route with a public article title and source path. `contact-form.ts` accepts only same-site Docs/Blog path shapes, bounds the title, and fills the existing message textarea as text when it is empty. The contact page owns the draft; no global state, persistence, API or third-party submission is introduced.

Both email-app handoff and clipboard actions reveal the full recipient, subject and body in a read-only textarea. A visitor without a mail handler, or with denied clipboard access, can still select the draft manually. The existing local-only email composition policy is retained; no sent-success state is asserted. Full-page navigation continues to own listener lifetime.

## Agent Team product showcase — 2026-11-17

`/{lang}/agent-team/` is a static, bilingual product presentation composed of small Astro scenes. `/agent-team/` is an English alias; its progressive redirect preserves query/hash in script-enabled browsers and has a static fallback. Astro accepts optional trailing slashes so the advertised short URL resolves locally; generated canonical URLs retain trailing slashes. Cloudflare redirect rules cover both short forms. The existing header, footer, theme controls, locale switch and contact route are reused. The homepage's existing enterprise section and product navigation supply the entry rather than adding a second product hero.

| Concern                               | Pattern decision                | Owner and invariant                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project identity, cost and duration   | Reuse the project registry      | `projects.ts` owns the owner-provided case facts and pending independent-acceptance state.                                                                                                                                                                                                                                                                    |
| Employees, skills, narrative ordering | Typed immutable configuration   | `agentTeamShowcase.ts` owns the presentation DTOs and references project facts; dictionaries own every localized label and speaker note. No Agent Team runtime import or request.                                                                                                                                                                             |
| Scene composition                     | Static components               | Each scene projects configuration into semantic HTML / SVG, independently of animation. No React hydration or shared application store.                                                                                                                                                                                                                       |
| Seller View and chapter position      | Document-scoped browser adapter | `agent-team-showcase.ts` derives Seller View from the URL, uses native buttons and one IntersectionObserver, and preserves the mode across language switching. Hidden notes are excluded from the accessibility tree.                                                                                                                                         |
| Scroll storytelling                   | Reuse GSAP + ScrollTrigger      | One lazy animation context owns all timelines; a visibility observer initializes each later scene only as it approaches the viewport; desktop/no-reduced-motion media decides loading. Context teardown restores static styles and handles media changes, page exit and bfcache restoration. There are no per-component or per-frame window scroll listeners. |

The diagram is a conceptual distributed target, not a live topology. Skill token impact, capability bars and employee versions are explicitly illustrative; they do not establish proficiency or measured learning. Static content is complete without JavaScript, including timeline, architecture and evidence limitations. Mobile uses a vertical workflow and timeline. Animation failure leaves the static page readable. No new dependency, live backend, lead submission, deployment or product acceptance is introduced.

Final review: layout retains document concerns only; seller state and animations remain in dedicated adapters. No strategy/state-machine hierarchy is necessary for this immutable showcase. Existing city and product demonstrations keep their semantics. Tests validate the website, not the SFTP project's final acceptance.

The owner's skill-tree follow-up adds `EmployeeSkillTree.astro` and `EmployeePortrait.astro`. Native radio state selects an employee; native details state expands a method. CSS projects these states without JavaScript or an ARIA tree implementation. The typed configuration owns category-to-skill relationships; shared dictionaries own descriptions. The browser adapter only refreshes scroll measurements on native change/toggle events. Four owner-provided employee portraits are transformed by Astro's existing asset pipeline; no image library or runtime request is added. A one-shot passive scroll listener loads the optional desktop animation module only when needed; media changes and page exit cancel pending loading. Native styles render the initial core without GSAP.

The evidence-led moat follow-up adds `MoatScene.astro` between evolution and the final CTA. The project registry owns the owner-provided evidence status, review date, foundation IDs and pending proof steps. Dictionaries own bilingual copy and Seller Notes; the scene renders semantic lists and CSS connectors without new interaction state, animation lifecycle or dependencies. Ten chapter links now include the moat section.

The plain-language marketing revision replaces the employee scene's generic chat/team comparison with `ModelRelationship.astro`, a static explanation of underlying AI capabilities, work organization and the owner's task. Localized prose owns the analogy, product names and integration boundary; no provider registry, runtime adapter, service connection or client state is added. Existing role IDs, evidence facts and numerical case configuration remain unchanged.

## Business showcases — 2026-11-18

`/{lang}/showcase/` is a bilingual catalog with a weekly-report example and a short-video workflow concept. The shared navigation uses its existing native disclosure pattern. Static Astro pages own readable content; `src/i18n` owns both language sets. `content-case.ts` owns only document-local platform selection, revision number and approval state. A platform change or new feedback invalidates approval; a rejected draft requires a revision before review. Revision notes are illustrative user feedback, not an automated rewrite or a generated video. Publishing is a local simulation without network writes or saved state.

The browser speech adapter optionally reads English narration with an installed voice and stops on platform change, page exit or hidden document. Missing voices show a text fallback. Downloads contain plain-text editing instructions. CSS owns scroll-linked decoration, with a reduced-motion fallback. No store, backend, event bus or new dependency is introduced. The existing layout and product demonstrations retain their state owners.

### Parallax revision — 2026-11-19

The user requested the Cloud second version's scroll-led presentation. `ScrollStory.astro` replaces the initial brief/research blocks with three readable narrative steps and a shared sticky visual stage. `scroll-story.ts` is the sole visual scroll adapter: one passive listener batches measurements and CSS variable updates through requestAnimationFrame. It owns no review or publication state. Distinct transforms on the source, comments, research sheet and three storyboards provide depth. There is no continuous animation loop; hidden documents skip work, pagehide cancels a pending frame, and pageshow refreshes the projection. Native details preserve the source checklist. Small screens and reduced-motion preferences use a static reading sequence; JavaScript failure leaves all text readable. This revises the earlier CSS-only motion description for Case 2.

### Phone preview — 2026-11-19

`PhonePreview.astro` replaces the static storyboard cover with a phone-shaped short-video mock. `phone-preview.ts` independently owns each phone's local playback clock, scene, social toggles and nonmodal panels. Its bounded 12-second timer stops at completion, offscreen, hidden document or page exit. Playback changes illustrative captions over an original SVG landscape; it is not video decoding, generated footage or an external platform call. No-JavaScript keeps the first frame readable with controls disabled. Reduced motion removes camera and record animations. Platform/review state remains with the existing case controller.

The parallax stage and narrative now share one CSS grid area rather than a negative sticky margin. The story clips its own visual layer, keeping it inside its section at intermediate desktop widths.

### Encoded bilingual video revision — 2026-11-19

The owner clarified that actual narrated Chinese/English videos, plus independent video-language controls, are required. The timer-based silent mock has been replaced with two local H.264/AAC MP4 assets, corresponding posters, burned-in captions and optional VTT tracks. `scripts/generate-showcase-video.mjs` records the original illustrated scenes and narration and accepts an explicit encoder path. Installed macOS voices synthesize narration; encoding tools and intermediate media remain outside the repo.

`phone-preview.ts` now owns HTMLVideoElement playback, pause/mute, visibility lifecycle and media-language projection. The native media clock is the only playback clock. Language changes pause all videos, load the selected asset and update narration, captions, tags and the download link. A document event invalidates approval in `content-case.ts`; the media controller cannot approve publication. Platform changes select the corresponding default language. The browser speech adapter is removed from the case controller. Social controls remain local mocks.

### Voice audition controls — 2026-11-19

`VoiceAuditions.astro` projects two static MP3 samples, transcripts and native audio controls. Shared UI strings remain bilingual. One scoped capture-phase media play handler pauses other audio/video elements in the showcase to avoid overlapping narration. There is no new timer, shared application store, runtime synthesis API or persistence. Native controls and download links remain usable without JavaScript; without enhancement visitors can pause each audio themselves. The MP3 generation tool is temporary and not a project dependency.

### Case 3 product film — 2026-11-19

`/{lang}/showcase/case3/` adds a bilingual product-film page to the existing catalog. Locale dictionaries own the narration, storyboard and interface copy; the existing product registry supplies the product destination. Native video controls own playback, captions and seeking. A normal localized link selects the other film, and native details expose the complete transcript without JavaScript. No application state, backend, publishing simulation or runtime speech service is added.

Two owner-supplied portraits and two reviewed, owner-project UI captures are editorial assets. `generate-case3-speech.py` sends only the authored narration to the existing neural speech service; `generate-case3-video.mjs` renders the storyboard and encodes local H.264/AAC videos with explicit encoder configuration. Temporary speech and frame intermediates stay under `/tmp/case3-work`. Actual screen records, illustrated workflow cards and supplied portraits carry distinct labels. The film is authored in this portal task; it is not evidence that the Agent Team generated its own promotional film. Validation results belong in the Case 3 delivery record.

## Supplied video showcases — 2026-12-20

Cases 4 and 5 reuse static locale routes and the shared `VideoShowcase` component. Native video controls and direct file links need no application state or hydration. On mobile, the catalog anchor and the native disclosure have separate touch targets. The menu closes on focus transfer outside the header or on an outside tap. This avoids closing disclosures when touch input blurs a summary with no replacement focus.
