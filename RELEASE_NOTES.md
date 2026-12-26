## v8.2.9 — 2026-12-26

- Updated the workspace `parse5` resolution to patched version 8.1.1 to address [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84), a high-severity denial-of-service vulnerability.
- Aligned all 21 published packages to version 8.2.9. Public APIs and runtime code are unchanged.

## v8.2.8 — 2026-12-19

- Updated Vite from 8.3.5 to 8.3.8 to address [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7), a remote code execution vulnerability in network-exposed development servers.
- Aligned all 21 published packages to version 8.2.8. Public APIs and runtime code are unchanged.

## v8.2.7 — 2026-12-16

- Fixed React provider and renderer interoperability across package entry points in ESM and CommonJS.
- Added package export regression checks for shared React context behavior.
- Updated development dependencies and aligned all 21 published packages to version 8.2.7.

## v8.2.6 — 2026-12-10

- Reduced MUI package import overhead by importing icons individually.
- Updated XML dependencies and aligned all 21 published packages to version 8.2.6.

## v8.2.5 — 2026-11-02

- Added preview and storage integration coverage for idempotent retries, response limits, and runtime settings failures.
- Moved Preview tests into a dedicated test directory.
- Updated the React, Vite, Vitest, jsdom, and Biome development toolchain.
- Aligned all 21 published packages to version 8.2.5.

# Release notes

This file is the historical record of user-visible changes. The README focuses on the
current release and usage information.

## v8.2.3 — 2026-10-22

- Updated the Vite and Vitest toolchain to patched versions to resolve development dependency advisories.
- Aligned all 21 published packages to version 8.2.3.

## v8.2.2 — 2026-10-10

- Reworked the Preview app into a customer survey workspace with survey templates, editing, respondent preview, response search, analytics, and export flows.
- Added validated schema backup/import, reviewable mock AI drafts, and navigation that preserves in-session drafts and respondent progress.
- Updated workspace dependency resolutions for `source-map-js` and `undici`.
- Aligned all public packages to version 8.2.2.

## v8.2.1 — 2026-10-09

- Added a captured respondent Preview screen to the English and Japanese README demo sections.

## v8.2.0 — 2026-09-27

- Added form-wide runtime settings for response windows, response caps, and candidate icon/color tokens without changing the schema version.
- Added runtime settings storage and lifecycle support across the built-in adapters, with response caps enforced across all schema versions.
- Added builder and renderer support for editing and displaying current settings, plus migration from the published schema's legacy response window and cap.
- Added atomic cross-version response limit checks, cap reduction behavior, and Web Locks coordination for LocalStorage where supported.

## v8.1.5 — 2026-09-21

- Added the redesigned AI survey creation initial dialog state with localized notices, prompts, quick replies, and input guidance.
- Added Japanese/English switching for the Preview AI creation flow and mock responses.
- Added a show/hide toggle for the survey brief with an initial visibility option.

## v8.1.4 — 2026-09-21

- Redesigned the AI survey creation confirmation flow with question cards, removal controls, and preview/create actions.
- Added a respondent preview dialog with a non-submitting notice and accessible survey controls.
- Updated the preview app and MUI/custom-survey-client examples to match the new authoring and preview screens.

## v8.1.3 — 2026-09-21

- Fixed builder validation navigation ordering so the selected page cannot overwrite the target question.
- Removed duplicate MUI respondent labels, descriptions, and validation messages while preserving control error and ARIA state.
- Fixed confirmation focus for custom buttons, duplicate progress slots, mobile navigation order, and empty-question navigator labels.
- Added regression coverage for MUI respondent controls, choice cards, ratings, confirmation focus, and every respondent button kind.

## v8.1.2 — 2026-09-20

- Added lossless generic FormSchema conversion for locale configuration, translation metadata, submission settings, pages,
  conditions, choice settings, quiz metadata, and unknown JSON metadata.
- Added typed `TypedFormField<TMetadata>`, `TypedFieldOption<TMetadata>`, and metadata codec APIs for application-owned
  field, option, and translation metadata.
- Added `FormBuilder.normalizeField` mutation hooks for survey-specific defaults and field/option normalization.
- Added the provider-neutral AI survey creation client APIs and `@form-engine-ts/custom-survey-client/ai-creation` entrypoint.

## v8.1.1 — 2026-09-20

- Added the provider-neutral AI survey creation assistant with a structured `SurveyCreationBrief`, bounded clarification,
  quick replies, cancellation, retry, and fallback to the existing editor.
- Added the React headless controller and MUI conversation, brief, Draft Review, revision, and customization APIs.
- Added a deterministic Preview mock and HTTP adapter reference, while preserving the existing authoring parse/preview/apply
  and `FormPolicy` boundary.

## v8.1.0 — 2026-09-20

- Added privacy-preserving Core Interaction Telemetry events and `aggregateInteractionEvents()` funnel analytics.
- Added deterministic Core Optimization Insights with configurable sample and metric thresholds, including submit-failure
  and validation-friction diagnostics.
- Added same-form Interaction Analytics Version Comparison with percentage-point rate deltas, duration deltas, and
  matched, added, and removed page/field metrics.
- Added optional React `FormRenderer` telemetry integration with adapter failure isolation, event deduplication, and
  StrictMode-safe lifecycle tracking.
- Added a Preview Interaction Analytics panel showing form, page, and field funnel metrics.
- Corrected Interaction Telemetry page completion, field duration fallback, session reset, validation failure counting,
  and exit flushing without changing its public analytics contracts.
- Corrected page drop-off insight metric semantics, made field-focus diagnostics opt-in, validated optimization
  thresholds and sample sizes, and added public API verification to CI.

- Added the provider-agnostic Core AuthoringSuggestion contract with deterministic IDs at apply time, policy/schema
  validation, immutable preview/apply, partial selection, and stale-schema rejection.
- Made `AuthoringAssistantAdapter.generate()` and operation previews required, added structured response parsing, bounded
  authoring context extraction, explicit preview options, and valid Core no-op semantics for empty selection.
- Added controlled MUI selection, field-type-aware actions, human-readable before/after rows, localized operation and
  property/value labels including added choice options, and disabled invalid operations.
- Added `createAuthoringRequestFromQualityIssue()` and an optional `SurveyQualityPanel` AI-fix action. Provider SDKs and
  credentials remain server-side application responsibilities. Added `applyAndRecheckQuality()` for a successful apply →
  quality recheck flow without coupling the Core authoring and Quality domains. The quality panel uses the existing
  custom-survey translation scope for default actions and empty states.
- Removed the complete schema from the public `AuthoringRequest` boundary; providers receive only bounded authoring
  context, with answer-shaped context keys excluded.

## Latest release

### v8.0.2 — 2026-09-18

- Added customizable empty-state, locale-toolbar, and column-header surfaces to the MUI translation comparison workspace.
- Added source and target column appearance options plus actionable header state for translation progress and retry controls.
- Added localized English and Japanese copy for the comparison empty state.
- Aligned all public packages to version 8.0.2.

### v8.0.1 — 2026-09-18

- Implemented `saveSubmissionWithinLimit` across all built-in storage adapters.
- Preserved idempotent retries at capacity and enforced form-version-scoped limits under concurrent submissions.
- Added shared response-limit contract coverage and documented each adapter's atomicity requirements.
- Aligned all public packages to version 8.0.1.

### v8.0.0 — 2026-09-18

- Preserved standard MUI section layout when `muiSlotProps.paper.sx` is customized.
- Made MongoDB non-atomic form deletion explicit with `allowNonAtomic: true` when transactions are unsupported, including partial-failure reporting.
- Added server-side honeypot context, stable attempt-based option shuffling, submit-time acceptance rechecks, and idempotent retries after response limits are reached.
- Added customizable quiz sharing and visibility-aware poll embeds for React and MUI.
- **Breaking:** storage adapters must implement range-aware `countSubmissions(formId, formVersion?, options?)` and atomic `saveSubmissionWithinLimit(submission, maxResponses, options?)`; the paged fallback and process-local capacity lock were removed.
- Deprecated the legacy client-side React `SubmissionGuard`; use the Core guard contract for server-side submission protection.
- Aligned all public packages to version 8.0.0.

### v7.18.0 — 2026-09-17

- Added configurable Content Mode policies for question counts, option counts, allowed field types, and custom quiz evaluation.
- Added schema mapping, cross-form analytics, lifecycle-aware storage contracts, and framework-independent storage contract fixtures.
- Extended React, MUI, and storage adapters while removing the deprecated `@form-engine-ts/legacy` package.
- Aligned all public packages to version 7.18.0.

### v7.17.3 — 2026-09-16

- Added the React `fieldEditorPreview` slot for customizing non-selected questions in `fieldEditorMode="single"`.
- Added the standard MUI numbered question preview with clickable focus, hover styling, and `muiSlotProps.questionPreview`.
- Aligned all public packages to version 7.17.3.

### v7.17.2 — 2026-09-16

- Added same-browser anonymous respondent draft resume for surveys with seven-day expiry, answer and page restoration, start-over controls, and device-saving opt-out.
- Added shared React and MUI resume UI, localized English/Japanese messages, storage failure handling, and preview wiring with form/version-scoped keys.
- Aligned all public packages to version 7.17.2.

### v7.17.1 — 2026-09-15

- Added four bilingual purpose templates for survey, poll, and quiz creation through the Core `FormTemplate`, `getFormTemplates`, and `createSchemaFromTemplate` APIs.
- Added the preview new-form flow for mode selection, blank or template creation, template content review, same-ID retry after save failure, and accessible Japanese/English labels.
- Aligned all public packages to version 7.17.1.

### v7.17.0 — 2026-09-14

- Added optional single-page editing to the React and MUI builders, with page selection, question counts, page-aware question creation, split and deletion guidance, and preserved question ordering and assignments.
- Added accessible respondent page navigation that focuses and scrolls to the new page heading after navigation while preserving initial focus and validation-error focus behavior.
- Added English and Japanese copy for the new page authoring and navigation experiences, plus preview controls for switching between all-pages and single-page editing.
- Aligned all public packages to version 7.17.0.

### v7.15.0 — 2026-09-12

- Added an all-languages aggregate tab to response summaries, with scope-aware tab options, controlled selection, and customizable tab slots while preserving the language-only APIs.
- Added typed summary-tab contracts and aligned the MUI response-summary adapter with the new aggregate and language scopes.
- Forced the workspace `esbuild` resolution to `0.28.2` to address the audited development-server file-read vulnerability.
- Aligned all public packages to version 7.15.0.

### v7.14.2 — 2026-09-10

- Added localized validation-summary messages for English and Japanese, including singular/plural forms and `{{count}}` interpolation.
- Added `validationSummary` and `validationSummaryPlural` overrides to `FormRendererMessages`.
- Aligned all public packages to version 7.14.2.

### v7.14.1 — 2026-09-10

- Clarified the MUI translation comparison workspace language-add flow by labeling the selector `追加する言語を選択` and the action button `翻訳言語を追加`.
- Aligned all public packages to version 7.14.1.

### v7.14.0 — 2026-09-09

- Added inline poll result bars, localized vote counts, and percentages inside each radio or checkbox answer row.
- Added the optional `alreadyVoted` renderer API so `after_submit` results can load on initial render for identified voters.
- Added optimistic poll aggregation while submission and result loading are pending, followed by server-authoritative refresh.
- Added strict Core validation for mode-specific poll and quiz schemas plus shared local/server quiz evaluation results and rewards.
- Added preview persistence checks across schema versions and preserved answer state when switching between MUI and Tailwind.
- Aligned all public packages to version 7.14.0.

### v7.12.0 — 2026-09-09

- Added the framework-neutral `ContentRenderer` for Survey, Poll, and Quiz respondent flows.
- Added inline quiz correctness feedback with accessible status messaging, answer-field state classes, and score/pass summaries.
- Added typed class-name and slot customization for Tailwind and other host design systems while preserving the MUI adapter.
- Added a MUI/Tailwind respondent-renderer switch and shared-state demo to the preview app.
- Aligned all public packages to version 7.12.0.

### v7.11.0 — 2026-09-08

- Added reusable Core response-summary domain APIs and localized content-mode translation contracts.
- Added customizable React form-renderer completion slots while preserving the existing root API.
- Added focused MUI entry points for the builder, renderer, survey summary, and survey domain, including respondent content and poll-result views.
- Integrated the MUI builder and renderer flows into the preview's Survey, Poll, and Quiz workspaces.
- Aligned all public packages to version 7.11.0.

### v7.10.0 — 2026-09-08

- Added localized content-mode settings for Survey, Poll, and Quiz builders, including optional mode selection.
- Added the framework-neutral `basicSettingsAfter` builder slot with resolved components and translation access.
- Added customizable MUI controls for Poll and Quiz settings, including radio slot props and read-only handling.
- Preserved unknown metadata and inactive mode settings when switching content modes.
- Aligned all public packages to version 7.10.0.

### v7.9.0 — 2026-09-08

- Added Core content-mode primitives for quiz authoring, immediate feedback, grading, poll publication, and poll result aggregation.
- Added preview flows for creating and editing quiz/poll content, submitting responses, and viewing results.
- Added reusable React page-condition controls with injected builder primitives, preceding-question restrictions, read-only support, and the existing condition operators.
- Added MUI multi-page builder management with page creation/deletion, title and description editing, question assignment and ordering, conditional visibility, translations, feature flags, and custom slots.
- Aligned all public packages to version 7.9.0.

### v7.8.0 — 2026-09-02

- Added root-exported Survey definition/FormSchema conversion APIs with reverse conversion, choice normalization, supported constraints, locale/version, completion message, and metadata preservation.
- Added standard React Renderer accessibility hardening for native field groups, control-level ARIA state, keyboard/read-aloud semantics, visually hidden controls, and axe regression tests.
- Added a standard Mapping conflict callback with atomic latest mappings/revision state updates, plus `retry()` and `reload()` operations for create, remove, and reorder workflows.
- Added a common translation text metadata codec with source-text hash generation, automatic/manual translation state, edit timestamps, unknown metadata preservation, and translation `AbortSignal` integration.

### v7.7.0 — 2026-09-02

- Added standard `AddIcon` and `DeleteOutlineIcon` to MUI translation locale actions.
- Added locale action icon overrides and a `renderLocaleActions` customization point to
  `TranslationComparisonWorkspace`, while preserving labels, accessibility, confirmation, and mutation behavior.
- Aligned `TargetLocaleHeaderToolbar` with the comparison workspace locale action icons.
- Added per-language lazy Response Summary loading with abort handling, caching, typed loading/error state, and reload support.
- Added localized default skip-reason rendering with a replaceable `slots.skipReasons` area.
- Added the shared schema text metadata codec with source-text hashes, manual/automatic source state, dates, and legacy metadata normalization.
- Added revision-aware Mapping create/remove/reorder operations and typed `REVISION_CONFLICT` state carrying the latest mappings and revision.

### v7.6.0 — 2026-09-01

- Moved Response Summary language state, labels, tab inputs, and language-specific aggregate conversion into `useSurveyResponseSummaryDomain`; its result can be spread directly into `SurveyResponseSummaryDomain`.
- Added package-owned translation metadata policy, source-text hash generation, report callbacks, and the async-only `AsyncTranslationAdapter` contract while preserving v7.5 migration inputs.
- Made Mapping `reorderMany` an atomic request with selection and expected revision, committed mappings/revision results, validation, and rollback hooks.
- Aligned all public packages to version 7.6.0.
- This release intentionally prioritizes the proposed v7.6 interfaces: migrate schema translation to `AsyncTranslationAdapter` and Mapping callers to `reorderMany({ mappings, selection, signal })`.

### v7.5.0 — 2026-09-01

- Completed controlled Workflow expansion: `showToggle`, toggle/step slots, contextual step rendering, and `expanded`-driven visibility. This release intentionally prioritizes the new controlled I/F over v7.4 callback/type compatibility.
- Added Domain Response Summary language-tab slots, localized labels, and language label resolvers.
- Added `translateSurveySchema` for form/page/question/choice translation with translation metadata preservation.
- Added bulk Mapping CRUD reorder APIs and a Quality issue mapper for domain issue fields.
- Exposed `SurveyTranslationScope.locale`, aligned all public packages to version 7.5.0, and recorded the intentional breaking API upgrade in the release validation workflow.

### v7.4.0 — 2026-08-31

- Added domain-first Editor and Response Summary APIs with adapters, controlled state, custom aggregates, and replaceable slots.
- Added typed Quality/Version action results, controlled Workflow state, generic Mapping CRUD, and a unified translation Provider contract.
- Published the new APIs from the package root and documented the v7.3 to v7.4 migration and local implementation deletion map.
- Aligned all public packages to version 7.4.0.

### v7.3.0 — 2026-08-31

- Added direct free-text translation state synchronization and application-owned asynchronous PII confirmation callbacks.
- Added structured version action results with adapter error messages, original quality-check payloads, and operation-level result state while preserving boolean v7.2 returns by default.
- Added reusable domain adapters for editor, response summary, and free-text features, plus the slot-based, UI-library-neutral `SurveyVersionPanel`.
- Unified provider inputs with namespace and i18n-compatible options and aligned all public packages to version 7.3.0.

See the [GitHub release for v7.3.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v7.3.0).

### v7.1.0 — 2026-08-31

- Expanded `@form-engine-ts/custom-survey-client` with action-oriented editor and version controller aliases while preserving the existing adapter and hook names.
- Added quality-issue accept/reject decisions, draft clone/delete operations, visibility actions, and operation-state tracking for survey version workflows.
- Added `FormResponse` normalization for free-text translation, duplicate-ID protection, cancellable PII confirmation, and the `SurveyFreeTextTable` alias.
- Added survey translation adapter creation helpers, `SurveyProvider`, `useSurveyEditorController`, and additional editor slots for notifications, card settings, and submission settings.
- Aligned all public packages to version 7.1.0.

See the [GitHub release for v7.1.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v7.1.0).

### v7.0.0 — 2026-08-31

- Removed the legacy Azure Table `answers` contract, codecs, and types from the standard packages; migration-only helpers now live in `@form-engine-ts/legacy`, while the standard Azure codec writes only the canonical submission payload.
- Added `createSubmissionIdentity` to manage `idFormat`, scope, attempt storage, receipt storage, and Submission ID generation across Controller, Renderer, and Submission APIs, including end-to-end ULID support.
- Added a structurally tRPC-compatible typed error formatter and `getTrpcSubmissionErrorData` for direct restoration of field errors, form errors, and PII findings without application casts.
- Made typed paging/filtering, free-text listing, aggregation, CSV export, idempotent saving, and typed validation required parts of the shared MongoDB and Azure Table storage contract.
- Aligned all public packages to version 7.0.0.

See the [GitHub release for v7.0.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v7.0.0).

### v6.11.0 — 2026-08-31

- Added `@form-engine-ts/custom-survey-client` with a shared `SurveyUiProvider`, adapter-driven `SurveyEditor`, free-text answer translation workflow, quality/version operations, and localized response summary components.
- Added transport-neutral adapters and slot/render-prop extension points so consuming applications can keep their own persistence, authentication, notifications, and UI.
- Aligned all public packages to version 6.11.0.

See the [GitHub release for v6.11.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.11.0).

### v6.10.0 — 2026-08-30

- Added a combined tRPC error formatter/client restoration integration for typed submission errors.
- Added the `controller` prop to `FormRenderer` and kept `submissionController` as a compatibility alias.
- Added schema-derived `FormValuesForSchema` types to `createZodFormCodec`.
- Unified typed `fetchPage` contracts and page results for MongoDB and Azure Table storage.
- Added the Core submission pipeline for codec normalization, schema validation, PII confirmation, idempotent saving,
  and typed errors.
- Aligned all public packages to version 6.10.0.

See the [GitHub release for v6.10.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.10.0).

### v6.9.0 — 2026-08-30

- Added `createFormSubmissionSchema({ metadata })` for metadata-aware wire schemas.
- Added common FormSchema, Zod-compatible schema, and callback validation sources to Azure Table and MongoDB saves.
- Added direct `submissionController` integration for `FormRenderer`.
- Added a typed tRPC submission-error adapter that preserves field errors, form errors, and PII findings.
- Moved `answers` migration helpers to `@form-engine-ts/legacy`.
- Aligned all public packages to version 6.9.0.

See the [GitHub release for v6.9.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.9.0).

### v6.8.0 — 2026-08-30

- Added the canonical Azure Table submission codec, which persists `FormSubmission.values` and never writes legacy `answers` columns; optional strict detection reports legacy entities explicitly.
- Added metadata-typed Azure Table and MongoDB factories with typed page, text-answer, fetch, and save APIs.
- Added payload-hash idempotency results (`created`, `duplicate`, and `conflict`) and optional schema re-validation for both storage adapters.
- Unified scoped submission attempts with UUID/ULID identity formats, retry ID reuse, and receipt association.
- Added standard Japanese translation placeholders with source/target locale interpolation, comparison input sizing, status styling, and accessibility defaults for fields.
- Aligned all public packages to version 6.8.0.

See the [GitHub release for v6.8.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.8.0).

### v6.7.0 — 2026-08-30

- Added metadata-aware CSV exports with selectable metadata columns and streaming support for iterable and web-stream consumers.
- Added typed submission pagination helpers and typed `fetchPage` access for Azure Table and MongoDB storage adapters.
- Added custom translation workspace dictionaries for status labels, locale names, placeholders, and headers.
- Expanded comparison-workspace layout and input customization with target-specific settings, grid ratios, sizing, and alignment controls.
- Aligned all public packages to version 6.7.0.

See the [GitHub release for v6.7.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.7.0).

### v6.6.0 — 2026-08-30

- Added metadata-typed storage and paged-storage contracts so application metadata remains typed through persistence and pagination.
- Improved scoped submission receipt queries for custom stores without `getBatch`, preserving `deckId` and `sessionId` scope values.
- Added per-target comparison layout overrides for title, completion-message, question, and option rows.
- Refactored the preview app navigation and panels into focused modules with expanded builder and submission coverage.
- Aligned all public packages to version 6.6.0.

See the [GitHub release for v6.6.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.6.0).

### v6.5.0 — 2026-08-30

- Added typed submission metadata across the React provider and renderer, including reusable submission helpers and scoped receipt storage.
- Added configurable pre-submit confirmation text, sensitive-value display modes, and confirmation recheck behavior.
- Added comparison-workspace appearance controls for input borders, layout, responsive behavior, and status presentation.
- Improved MUI select controls with descriptions, label/rich option display, and appearance overrides; application i18n catalogs can also be supplied to the builder.
- Aligned all public packages to version 6.5.0.

See the [GitHub release for v6.5.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.5.0).

### v6.4.0 — 2026-08-30

- Added configurable tabs/select locale controls and a custom locale-selector slot to the MUI translation workspaces.
- Added localized locale labels throughout translation workspaces, including errors and confirmation dialogs.
- Added translation comparison item icons with default node/property icons and customization callbacks.
- Aligned all public packages to version 6.4.0.

See the [GitHub release for v6.4.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.4.0).

### v6.3.0 — 2026-08-29

- Expanded the translation comparison workspace with locale selection, locale add/remove flows, localized labels, internal-path visibility, and policy-aware controls.
- Added provider-specific JSON extension preservation to canonical translation metadata migrations.
- Added localized workspace messages for source-locale validation, locale actions, removal confirmation counts, and node-kind labels.
- Aligned all public packages to version 6.3.0.

See the [GitHub release for v6.3.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.3.0).

### v6.2.0 — 2026-08-29

- Added cancellation, progress reporting, and partial-failure handling to asynchronous schema translation through `AbortSignal`, `onProgress`, and `continueOnError`.
- Extended `AsyncTranslationAdapter` and translation workspace hooks with cancellation controls, typed progress, reports, and retryable failure details.
- Added batch progress, retry, and cancellation controls to the MUI translation and comparison workspaces while preserving customizable header and row slots.
- Aligned all public packages to version 6.2.0.

See the [GitHub release for v6.2.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.2.0).

### v6.1.0 — 2026-08-29

- Added `useTranslationComparison` and `TranslationComparisonWorkspace` for side-by-side source/translation editing with status summaries, stale-source highlighting, and single-slot or batch translation.
- Added strict locale-required submission and wire contracts, including `StrictFormSubmission`, `StrictFormSubmissionWire`, and `StrictFormSubmissionWireSchema`.
- Added missing-translation diagnostics, strict translator behavior, comparison-workspace catalogs, and policy-aware localization workspace options.
- Improved structured submission errors and Azure Table submission handling for the new strict contracts.
- Aligned all public packages to version 6.1.0.

See the [GitHub release for v6.1.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.1.0).

### v6.0.0 — 2026-08-29

- Breaking release: made `values` the canonical submission answer property and removed the legacy `answers` alias from `FormSubmission`.
- Added wire conversion plus explicit legacy `answers` compatibility helpers for migration code.
- Added submission error serialization/deserialization and PII findings to typed confirmation errors.
- Added typed translation workspace lifecycle events, translation-change metadata, and replaceable locale-removal confirmation slots.
- Added a legacy Azure Table codec for migrating entities that use the older partition, row-key, answer, and version fields.
- Aligned all public packages to version 6.0.0.

See the [GitHub release for v6.0.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v6.0.0).

### v5.1.0 — 2026-08-29

- Added a public submission wire contract, Zod runtime schemas, submission serialization, and JSON-serializable submission errors for API and persistence boundaries.
- Expanded CSV export with custom columns, locale and PII status columns, streaming support, and compatible BOM/formula-injection option aliases.
- Added locale catalogs, locale lifecycle callbacks, manual-only translation targets, and replaceable React/MUI translation workspace slots with localized messages.
- Added logical-to-physical field mapping support to the Azure Table storage adapter.
- Aligned all public packages to version 5.1.0.

See the [GitHub release for v5.1.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v5.1.0).

### v5.0.1 — 2026-08-29

- Fixed npm Sigstore provenance validation by including the canonical GitHub repository metadata in every published package, including `@form-engine-ts/storage`.
- Added release validation that rejects packages with missing or mismatched repository metadata before publication.
- Aligned all public packages to version 5.0.1.

See the [GitHub release for v5.0.1](https://github.com/nitta-a/form-engine-ts/releases/tag/v5.0.1).

### v5.0.0 — 2026-08-29

- Major release: typed submission and validation APIs, cursor pagination, transition commits, PII metadata normalization, and the shared `@form-engine-ts/storage` package are now available together.
- Added typed English/Japanese i18n catalogs, fallback translation, and independent `FormEngineI18nProvider` UI/content locale support across React and MUI.
- Translation workspace mutations now return structured results with typed failure details; consumers should handle the new result shapes and `TranslationWorkspaceError` values.
- Preserved the legacy `BuilderTranslationKey` pattern alias while adding the strict known-key catalog types.
- Aligned all public packages to version 5.0.0.

See the [GitHub release for v5.0.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v5.0.0).

### v4.9.0 — 2026-08-29

- Added typed submission metadata and the object-input `createSubmission` overload with generated IDs, answer snapshots, and schema revisions.
- Added `validateSubmission` with injectable privacy detection and serializable field/form error results.
- Added cursor payload contracts, filter-aware pagination helpers, async page iteration, and the new `@form-engine-ts/storage` package.
- Added typed version-transition contexts and `commitVersionTransition`, plus PII finding normalization for persisted metadata.
- Expanded storage adapter contracts with metadata filters, date ranges, and multi-field text-answer paging.
- Added typed translation keys, official Japanese/English catalogs, safe fallback translation, and the public `FormEngineTranslator` API.
- Added `FormEngineI18nProvider` for independent UI and schema/content locales across the React and MUI integrations.
- Translation workspace mutations now return discriminated structured results for validation, read-only, adapter, and translation failures.
- Aligned all public packages to version 4.9.0.

See the [GitHub release for v4.9.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.9.0).

### v4.8.0 — 2026-08-29

- Added `normalizeLocale` for canonical BCP 47 locale normalization, including underscore-separated compatibility input and invalid-tag rejection.
- Applied locale normalization consistently to schema validation, policies, sanitization, translation slot lookup, and React translation workspace updates.
- Canonicalized locale-keyed content during sanitization and prevented equivalent locale spellings from bypassing duplicate, allowed-locale, or required-locale checks.
- Aligned all public packages to version 4.8.0.

See the [GitHub release for v4.8.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.8.0).

### v4.7.0 — 2026-08-29

- Added `TranslationMigrationContext` to custom translation metadata migrators, including locale, JSON path, property, node kind, and node identifiers.
- Added an extensible locale-validation pipeline with BCP 47 and duplicate checks before custom validation callbacks.
- Expanded custom locale validators to receive the default locale, current locales, and active `FormPolicy`, with boolean, message, and structured results supported.
- Aligned all public packages to version 4.7.0.

See the [GitHub release for v4.7.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.7.0).

### v4.6.0 — 2026-08-29

- Added legacy translation metadata detection, migration to canonical metadata, and customizable metadata normalization.
- Added `removeLocaleFromSchema` to remove a locale registration together with all localized values and metadata.
- Added translation workspace locale validation through `FormPolicy` or a custom validator, with structured add-locale results.
- Added the `PopulateTranslationsOptions` compatibility alias and safeguards for custom manual-translation policies.
- Aligned all public packages to version 4.6.0.

See the [GitHub release for v4.6.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.6.0).

### v4.5.0 — 2026-08-28

- Added nested `all`/`any` display rules with show/hide actions, expanded condition operators, and cycle details in schema issues.
- Added schema-driven submission confirmation settings and builder controls for configuring the confirmation presentation.
- Added translation slot collection, source-text hashing, stale/manual status tracking, protected batch population, and the React/MUI translation workspace.
- Added focused single-field editing and selection controls to the React and MUI builders.
- Aligned all public packages to version 4.5.0.

See the [GitHub release for v4.5.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.5.0).

### v4.4.0 — 2026-08-27

- Added per-question-type choice-field layouts for radio, checkbox, multi-select, and select questions.
- Added customizable grouped-choice rendering slots, CSS custom properties, and the MUI `MuiChoiceGroupSlot` adapter.
- Added preview demonstrations and regression coverage for grouped layouts and MUI theme integration.
- Aligned all public packages to version 4.4.0.

See the [GitHub release for v4.4.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.4.0).

### v4.3.2 — 2026-08-27

- Added the React Renderer `appearance.choiceField` preset for grouped radio and checkbox fieldsets with accessible legends, validation state, and keyboard interaction.
- Retained flat choice rendering by default and added the deprecated `groupedChoiceFields` compatibility alias.
- Aligned all public packages to version 4.3.2.

See the [GitHub release for v4.3.2](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.3.2).

### v4.3.1 — 2026-08-27

- Made the React confirmation summary slot's `visibleItems` field optional for SemVer-compatible adoption.
- The Renderer continues to provide formatted visible answer items at runtime.
- Aligned all public packages to version 4.3.1.

See the [GitHub release for v4.3.1](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.3.1).

### v4.3.0 — 2026-08-27

- Added a generic pre-submission answer confirmation flow to the React Renderer, independent of submission guards.
- Added standard inline, replacement, and dialog confirmation presentations with formatted visible answer summaries.
- Added `SubmissionConfirmationOptions` and `visibleItems` to the public React confirmation API.
- Aligned all public packages to version 4.3.0.

See the [GitHub release for v4.3.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.3.0).

### v4.2.0 — 2026-08-27

- Added field constraint policies for field defaults, fixed values, and bounded rating, text, and choice properties.
- Added `keyPrefix` and fallback locale support to the official i18next adapter.
- Added grouped MongoDB collection names and custom index definitions while retaining the legacy collection options.
- Added the v3 to v4 migration guides and aligned all public packages to version 4.2.0.

See the [GitHub release for v4.2.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.2.0).

### v4.1.0 — 2026-08-27

- FieldEditor property controls can now independently be editable, read-only, or hidden, including type-specific limits and bounds.
- Field-type Select options can be transformed and sorted through the public builder API.
- Added the official i18next translation adapter package.
- All public packages were aligned to version 4.1.0.

See the [GitHub release for v4.1.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.1.0).

### v4.0.0 — 2026-08-27

- This major release includes the translation fallback, typed Select, expanded field-type slot, and grouped MUI Select APIs introduced in v3.3.0.
- The public API reports now intentionally record the breaking type changes under the v4.0.0 release.
- All public packages were aligned to version 4.0.0.

See the [GitHub release for v4.0.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.0.0).

### v3.3.0 — 2026-08-27

- Translation adapters can report unresolved keys with `undefined` or `null`; the React builder now resolves canonical keys, legacy aliases, and default catalog values consistently.
- React Select props preserve typed string values through `SelectComponentProps<T>` and `BuilderSelectProps<T>`.
- The MUI field-type slot receives resolved control attributes, options, icons, descriptions, and category groups; grouped Select menus render accessible subheaders.
- All public packages were aligned to version 3.3.0.

See the [GitHub release for v3.3.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v3.3.0).

### v3.2.0 — 2026-08-27

- `BuilderSelectOption<T>` now supports typed string values while retaining rich icons, descriptions, disabled states, categories, and metadata.
- Select component props accept both string options and rich option objects, with custom option/value renderers preserved across adapters.
- MUI control-level slot props retain injected accessibility attributes while preserving the existing layout slot API.
- All public packages were aligned to version 3.2.0.

See the [GitHub release for v3.2.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v3.2.0).

### v3.1.0 — 2026-08-27

- React Select primitives now support rich option metadata, descriptions, disabled states, and custom option/value rendering.
- The MUI Builder adds rich field-type options with icons and descriptions, granular `fieldTypeSelect` and `fieldEditorHeader` slots, and custom field-type icons.
- MUI controls accept control-level `muiSlotProps` for text fields, selects, checkboxes, buttons, and icon buttons.
- Core field-type definitions and canonical builder translation keys are now exported for consistent integrations.
- Preview coverage, package documentation, and public API reports were updated for the new builder customization surfaces.

See the [GitHub release for v3.1.0](https://github.com/nitta-a/form-engine-ts/releases/tag/v3.1.0).

### v2.9.6 — 2026-08-26

- React Renderer now supports server-side validation errors through `FormSubmissionError`, including field-level error mapping and navigation to the affected page.
- Submission completion can render submitted values and response data through the completion and submitted-values slots, with configurable handling for hidden fields.
- Submission confirmation supports inline, dialog, and replacement modes with keyboard focus management and Escape-to-cancel behavior.
- The MUI Builder localization editor adds configured-locale summaries, an empty state, an `always` expanded mode, customizable empty-state text, and improved responsive layout.
- The preview app demonstrates server validation errors, submitted-value summaries, and confirmation behavior.

See the [GitHub release for v2.9.6](https://github.com/nitta-a/form-engine-ts/releases/tag/v2.9.6).

## English history

### v1.1.1 security, v2 extensibility, and v2.9 resilience APIs

CSV export neutralizes formula-like string cells after leading whitespace by default; pass
`{ neutralizeFormulas: false }` only for trusted data. The v2 APIs add JSON-only `metadata`/`translationMetadata` to every
schema node and submission, localized `completionMessage`, translation overwrite policies and reports, the policy-aware
`useFormBuilder` headless API, cancellable `beforeSubmit`, and replaceable renderer UI slots. All storage adapters preserve
extension metadata. `@form-engine-ts/zod` now uses Zod 4 as a peer dependency.

v2.1 moves `FormPolicy` and policy-aware `validateFormSchema` into Core so server and React validation return the same
issues. `transformFieldType` protects authoring translations and extension data during type changes. The headless builder
now owns all field/option/page/text/condition mutations, supports factory injection and typed ID failures, and the visual
builder exposes completion-message editing plus translation options/reports. Translation slots separate node metadata
from existing per-locale metadata, while Renderer adds page-header and submit-error slots.

The v2.1.1 patch adds Visual Builder `defaultFieldType`, typed `onActionError` notifications, and manual-translation
metadata creation. Its automatic translation default is now consistently `missing-only`, and field creation is disabled
when policy permits no type or the field limit is reached.

v2.2 adds `readOnly` and per-surface `features` controls to Visual Builder. `FormPolicy.allowedLocales` and `maxLocales`
now constrain schema validation and the headless/visual locale actions; allowed locale additions are presented as an
unregistered-locale selector. Page updates and locale mutations use the same typed `onActionError` pipeline as every
other visual action.

The Visual Builder also exposes orthogonal `components` and `slots` extension layers for design-system integration.
Primitive controls can be adapted to MUI/Tailwind components while domain surfaces—including only the automatic
translation actions—can be replaced independently. Core locale collection now scans translation and translation-metadata
keys on every schema node, closing unregistered, disallowed, and maximum-locale policy gaps.

v2.4 adds pure form-version transitions with optimistic revisions, mergeable incremental response analytics,
`AsyncIterable` CSV streaming with custom columns, MUI-oriented Builder input props, translation slot status, and a Zod
normalization codec. v2.5 adds stable keyset pagination to Memory, MongoDB, and PostgreSQL storage and introduces
`@form-engine-ts/translator-google-v3` for Translation Advanced glossaries, labels, automatic chunking, and exponential
retry on HTTP 429/5xx responses.

The v2.5.1 release hardens version transitions with typed validation/CAS failures, makes lenient incremental analytics
report skipped responses, and adds response-aware CSV columns plus Web/Node writable-stream piping. Paged storage can apply
metadata filters and predicates before sizing, including the new Azure Table adapter. Google Translation Advanced batches
by both item count and UTF-8 byte size and retries transient network/HTTP failures with `Retry-After`-aware full jitter.

v2.6 makes publish plans fully persistence-ready and asynchronous, preserving the actual archived record and adding
revision-based atomic commits to MongoDB. Azure Table paging now uses one native bounded page request with opaque service
continuation tokens, injectable entity codecs, separate schema/submission clients, and scalar metadata-to-OData filters.
Google Translation Advanced reports per-batch metrics, CSV custom columns may resolve asynchronously, and the new
`@form-engine-ts/translator-cache` provides deterministic TTL caching without coupling Core to a cache vendor.

v2.7 adds auditable clone/delete version-transition plans, typed atomic storage commits, a composable submission-filter
AST, and text-answer paging. MongoDB persists complete version state and audit events; Azure Table accepts arbitrary
entity layouts through a codec and per-form client resolver while bounding native-page scans. React can run ordered
privacy guards before submission, request explicit confirmation, persist SSR-safe submission receipts, and enforce native
text constraints. The new `@form-engine-ts/privacy` package detects common sensitive-data patterns without coupling Core
to a privacy implementation. Translation caching now provides bounded LRU/TTL memory storage and adapter-isolated keys,
while Google v3 skips blank API inputs and reports cache statistics. Release CI verifies public declaration snapshots and
waits up to three minutes for npm availability before producing package-specific release notes.

v2.8 guarantees that publishing an existing form version requires the complete current Published record and enforces one
Draft and one Published record per form in MongoDB while retaining multiple Archived records. Azure Table adds bounded,
item-level text-answer paging with cursors that resume inside an entity. React Builder edits source form text directly;
Renderer confirmation slots receive schema and visible answers, `onSubmit` response IDs flow into receipts, and batch
receipt hooks support dashboard views. Privacy detection recognizes `www.` URLs and merges overlapping findings. The
translation cache adds variant/custom keys and cumulative hit, miss, eviction, and size reporting.

v2.9 makes receipt persistence best-effort and adds SSR-safe submission attempts so network retries reuse a reserved ID.
Core provides abortable, cycle-safe page iteration and stricter Published-record guards. Azure text-answer cursors are
bound to their exact query by a SHA-256 fingerprint; MongoDB version commits fail fast when transactions are unavailable;
translation caches can bypass backend failures or propagate them by policy. Release CI now blocks incompatible public API
changes without a major release, publishes npm provenance, and generates API migration notes.

## 日本語の履歴

### v5.0.0 — 2026-08-29

- メジャーリリースです。型付きSubmission／検証API、カーソルページング、遷移コミット、PIIメタデータ正規化、共通`@form-engine-ts/storage`パッケージを統合しました。
- 型付き日本語／英語i18nカタログ、フォールバック翻訳、React／MUIでUIロケールとコンテンツロケールを分離する`FormEngineI18nProvider`を追加しました。
- 翻訳ワークスペースの変更処理が型付きのエラー詳細を含む構造化結果を返すようになりました。新しい結果型と`TranslationWorkspaceError`への対応が必要です。
- 既存の`BuilderTranslationKey`パターンaliasを維持しつつ、既知のキーを厳密に表すカタログ型を追加しました。
- 公開パッケージのバージョンを5.0.0に統一しました。

[v5.0.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v5.0.0)も参照してください。

### v4.9.0 — 2026-08-29

- 型付きSubmissionメタデータ、生成ID・回答スナップショット・スキーマリビジョンに対応したオブジェクト入力形式の`createSubmission`オーバーロードを追加しました。
- 注入可能なプライバシー検出と、シリアライズ可能なフィールド／フォームエラー結果を備えた`validateSubmission`を追加しました。
- カーソルペイロード契約、フィルター対応ページング、非同期ページ反復、新しい`@form-engine-ts/storage`パッケージを追加しました。
- 型付きバージョン遷移コンテキストと`commitVersionTransition`、保存用PII検出結果の正規化を追加しました。
- ストレージアダプターにメタデータフィルター、日付範囲、複数フィールドのテキスト回答ページングを追加しました。
- 型付き翻訳キー、公式の日本語／英語カタログ、安全なフォールバック翻訳、および公開`FormEngineTranslator` APIを追加しました。
- React／MUI連携に`FormEngineI18nProvider`を追加し、UIロケールとスキーマ／コンテンツロケールを分離できるようにしました。
- 翻訳ワークスペースの変更処理が、検証・読み取り専用・アダプター・翻訳エラーを判別可能な構造化結果として返るようになりました。
- 公開パッケージのバージョンを4.9.0に統一しました。

[v4.9.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.9.0)も参照してください。

### v4.8.0 — 2026-08-29

- アンダースコア区切りの互換入力にも対応し、不正なタグを拒否するBCP 47正規化関数`normalizeLocale`を追加しました。
- スキーマ検証、ポリシー、サニタイズ、翻訳スロット検索、React翻訳ワークスペースの更新でロケール正規化を統一しました。
- 同じロケールの異なる表記が、重複・許可ロケール・必須ロケールの検証を回避できないようにし、サニタイズ時にロケールキー付きコンテンツを正規化しました。
- 公開パッケージのバージョンを4.8.0に統一しました。

[v4.8.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.8.0)も参照してください。

### v4.7.0 — 2026-08-29

- カスタム翻訳メタデータ移行関数に、ロケール、JSONパス、プロパティ、ノード種別、ノード識別子を含む`TranslationMigrationContext`を追加しました。
- BCP 47形式と重複をカスタム検証関数より先に確認する、拡張可能なロケール検証パイプラインを追加しました。
- カスタムロケール検証関数がデフォルトロケール、現在のロケール一覧、適用中の`FormPolicy`を受け取り、真偽値・メッセージ・構造化結果を返せるようにしました。
- 公開パッケージのバージョンを4.7.0に統一しました。

[v4.7.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.7.0)も参照してください。

### v4.6.0 — 2026-08-29

- 旧形式の翻訳メタデータを判定し、標準形式へ移行できる機能と、メタデータ正規化のカスタマイズを追加しました。
- ロケール登録と、そのローカライズ済み値・メタデータをまとめて削除する`removeLocaleFromSchema`を追加しました。
- `FormPolicy`またはカスタム検証関数による翻訳ワークスペースのロケール検証と、構造化された追加結果を追加しました。
- `PopulateTranslationsOptions`互換aliasと、カスタム手動翻訳判定を保護する仕組みを追加しました。
- 公開パッケージのバージョンを4.6.0に統一しました。

[v4.6.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.6.0)も参照してください。

### v4.5.0 — 2026-08-28

- `all`／`any`でネストできる表示ルール、show／hideアクション、拡張された条件演算子、循環参照の詳細情報を追加しました。
- スキーマから送信確認を設定できるようにし、確認表示方法をBuilderから編集できるようにしました。
- 翻訳スロット収集、原文ハッシュ、stale／手動翻訳ステータス、手動翻訳を保護する一括生成、React／MUI翻訳ワークスペースを追加しました。
- React／MUI Builderに、設問を選択して1件ずつ編集するモードと選択状態の制御を追加しました。
- 公開パッケージのバージョンを4.5.0に統一しました。

[v4.5.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.5.0)も参照してください。

### v4.4.0 — 2026-08-27

- radio・checkbox・multi-select・select設問ごとに選択肢レイアウトを設定できるようにしました。
- Grouped UIの差し替えスロット、CSSカスタムプロパティ、MUI用`MuiChoiceGroupSlot`アダプターを追加しました。
- GroupedレイアウトとMUIテーマ連携のプレビューおよび回帰テストを追加しました。
- 公開パッケージのバージョンを4.4.0に統一しました。

[v4.4.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.4.0)も参照してください。

### v4.3.2 — 2026-08-27

- React Rendererに、アクセシブルなlegend、検証状態、キーボード操作に対応したradio・checkboxのグループ表示プリセットを追加しました。
- 既定では従来のフラット表示を維持し、非推奨の`groupedChoiceFields`互換aliasも提供します。
- 公開パッケージのバージョンを4.3.2に統一しました。

[v4.3.2のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.3.2)も参照してください。

### v4.1.0 — 2026-08-27

- FieldEditorの設問プロパティを、タイプ別の制限・境界値を含めて編集可、読み取り専用、非表示から個別に制御できるようになりました。
- 公開Builder APIでフィールド種別Selectの選択肢を変換・並び替えできるようになりました。
- i18next公式翻訳アダプターパッケージを追加しました。
- 公開パッケージのバージョンを4.1.0に統一しました。

[v4.1.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.1.0)も参照してください。

### v4.0.0 — 2026-08-27

- v3.3.0で導入した翻訳Fallback、型付きSelect、拡充されたフィールド型slot、グループ対応MUI Select APIをメジャーリリースとして提供します。
- 公開APIレポートに今回の破壊的な型変更をv4.0.0の変更として記録しました。
- 公開パッケージのバージョンを4.0.0に統一しました。

[v4.0.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v4.0.0)も参照してください。

### v3.3.0 — 2026-08-27

- 翻訳adapterが未解決キーに`undefined`または`null`を返せるようになり、React Builderが正規キー、旧Alias、デフォルト辞書を一貫して解決するようになりました。
- React Selectの`SelectComponentProps<T>`と`BuilderSelectProps<T>`が文字列値の型を保持するようになりました。
- MUIのフィールド型slotに解決済みの属性、選択肢、アイコン、説明、カテゴリが渡され、Selectメニューにアクセシブルなグループ見出しを表示します。
- 公開パッケージのバージョンを3.3.0に統一しました。

[v3.3.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v3.3.0)も参照してください。

### v3.2.0 — 2026-08-27

- `BuilderSelectOption<T>`が文字列値の型パラメータに対応し、リッチなアイコン、説明、無効状態、種別、メタデータを維持できるようになりました。
- Selectのpropsが文字列選択肢とリッチな選択肢オブジェクトの両方を受け付け、各adapterでカスタム描画を利用できます。
- MUIのコントロール単位slot propsでアクセシビリティ属性を保持し、既存のレイアウトslot APIとの互換性を維持しました。
- 公開パッケージのバージョンを3.2.0に統一しました。

[v3.2.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v3.2.0)も参照してください。

### v3.1.0 — 2026-08-27

- React Selectの基本コンポーネントが、説明・無効状態・追加メタデータ・選択肢と選択値のカスタム描画に対応しました。
- MUI Builderのフィールド型選択肢にアイコンと説明を追加し、`fieldTypeSelect`・`fieldEditorHeader`の個別slotと、フィールド型アイコンの差し替えを公開しました。
- MUIのテキストフィールド、Select、Checkbox、Button、IconButtonに、コントロール単位の`muiSlotProps`を指定できるようにしました。
- Coreからフィールド型定義と正規化されたBuilder翻訳キーを公開し、各種インテグレーションで一貫して利用できるようにしました。
- 新しいBuilderカスタマイズ面に合わせて、Preview、パッケージドキュメント、公開APIレポートを更新しました。

[v3.1.0のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v3.1.0)も参照してください。

### v2.9.6 — 2026-08-26

- React Rendererが`FormSubmissionError`によるサーバー側バリデーションエラーに対応し、設問単位のエラー表示と該当ページへの移動を行えるようになりました。
- 送信完了時に、completion slotとsubmitted-values slotから送信値・response情報を表示できるようになりました。非表示設問を含めるかも設定できます。
- 送信確認はinline、dialog、replaceの3モードに対応し、キーボードフォーカス管理とEscapeによるキャンセルを備えました。
- MUI Builderの言語設定編集に、設定済み言語のsummary、空状態、`always`展開モード、空状態メッセージのカスタマイズ、レスポンシブレイアウトを追加しました。
- Previewでサーバー検証エラー、送信値summary、送信確認の動作を確認できるようにしました。

[v2.9.6のGitHub Release](https://github.com/nitta-a/form-engine-ts/releases/tag/v2.9.6)も参照してください。

### v1.1.1セキュリティ対応、v2拡張、v2.9耐障害性API

CSV出力は先頭空白類の後が`=`, `+`, `-`, `@`で始まる文字列をデフォルトで無害化します。信頼済みデータでは
`{ neutralizeFormulas: false }`で無効化できます。v2 APIでは全スキーマノードと回答にJSON限定の
`metadata`/`translationMetadata`、多言語`completionMessage`、翻訳上書きポリシーとレポート、ポリシー対応の
Headless `useFormBuilder`、キャンセル可能な`beforeSubmit`、完全置換可能なRenderer UI Slotを追加しました。
全ストレージアダプターが拡張metadataを保持し、`@form-engine-ts/zod`はZod 4をpeer dependencyとして利用します。

v2.1では`FormPolicy`とポリシー対応`validateFormSchema`をCoreへ移し、サーバーとReactで同一issueを返します。
`transformFieldType`は形式変更時の原文・翻訳・拡張データを保全します。Headless Builderへfield/option/page/文言/条件の
全更新を集約し、factory注入と型付きID失敗を追加しました。Visual Builderは完了メッセージと翻訳設定・レポートを公開し、
翻訳slotはnode metadataと既存言語別metadataを分離します。Rendererにはpage headerとsubmit error slotを追加しました。

v2.1.1パッチではVisual Builderに`defaultFieldType`、型付き`onActionError`通知、手動翻訳metadata生成を追加しました。
自動翻訳の既定値を`missing-only`へ統一し、ポリシー上追加可能な型がない場合や設問上限到達時は追加を無効化します。

v2.2ではVisual Builderに`readOnly`と表示領域別の`features`制御を追加しました。`FormPolicy.allowedLocales`と
`maxLocales`はスキーマ検証およびHeadless/Visual Builderの言語操作に適用され、許可ロケールは未登録候補から選択できます。
ページ更新と言語操作も他のVisual actionと同じ型付き`onActionError`パイプラインを通ります。

Visual Builderはデザインシステム統合向けに、直交する`components`と`slots`の拡張層も公開します。MUI/Tailwind等へ
プリミティブ部品を差し替えつつ、自動翻訳actionだけを含むdomain領域を独立して置換できます。Coreのロケール収集は
全スキーマノードの翻訳・翻訳metadataキーを走査し、未登録・非許可・上限超過の抜け道を防ぎます。

v2.4では楽観revision付きの純粋なフォーム版遷移、結合可能な増分回答集計、カスタム列対応の
`AsyncIterable` CSVストリーム、MUI向けBuilder入力props、翻訳slot状態、Zod正規化codecを追加しました。
v2.5ではMemory・MongoDB・PostgreSQL Storageへ安定したkeyset paginationを追加し、Translation Advancedの
用語集・label・自動chunk分割・HTTP 429/5xx指数backoff retryに対応する`@form-engine-ts/translator-google-v3`を
新設しました。

v2.5.1では、version遷移に型付きvalidation/CAS失敗を追加し、lenient増分集計がスキップした回答をレポート
できるようにしました。CSVのカスタム列は回答・版・スキーマcontextを受け取り、Web/Node writable streamへ
backpressure対応で直接出力できます。ページングはページサイズ確定前のmetadata/predicate filterに対応し、Azure
Tableアダプターも追加しました。Google Translation Advancedは件数とUTF-8 byte数の両方でbatchを分割し、
`Retry-After`を尊重するfull jitter付きで一時的なnetwork/HTTPエラーをretryします。

v2.6ではpublish planを非同期かつそのまま永続化できる完全なrecord構成にし、実際の旧公開recordを保全して
MongoDBへrevisionベースのatomic commitを追加しました。Azure Tableはserviceのopaque continuation tokenを使い、
1 requestにつきnative pageを1件だけ取得します。entity codec注入、schema/submission client分離、scalar metadataの
OData変換にも対応しました。Google Translation Advancedのbatch report、非同期CSVカスタム列、およびvendor非依存の
TTL cache utility `@form-engine-ts/translator-cache`も追加しています。

v2.7ではclone/deleteの監査可能なversion遷移plan、型付きatomic storage commit、合成可能な回答filter AST、
text回答paginationを追加しました。MongoDBは完全なversion stateと監査eventを永続化し、Azure Tableはcodecと
form単位client resolverにより任意entity layoutへ対応しつつnative page scanを上限付きにします。Reactは送信前に
順序付きprivacy guardを実行し、明示確認、SSR-safeな送信receipt、native text制約を利用できます。新しい
`@form-engine-ts/privacy`はCoreを特定実装へ結合せず、標準的な機密データpatternを検出します。翻訳cacheには
上限付きLRU/TTL memory storageとadapter分離keyを追加し、Google v3は空文字をAPI送信せずcache統計をreportします。
Release CIは公開宣言snapshotを検証し、npm反映を最大3分待ってpackage別release noteを生成します。

v2.8では既存フォームの公開時に完全な現Published recordを必須化し、MongoDBでフォームごとにDraft/Publishedを
各1件へ制約しつつ複数Archived recordを保持します。Azure Tableはentity内の途中から再開できるcursorを備えた、
item単位のbounded自由記述pagingに対応しました。React Builderはフォーム原文を直接編集でき、Rendererの確認slotへ
schemaと表示中回答を渡し、`onSubmit`の回答IDをreceiptへ保存し、batch receipt hookで一覧取得できます。Privacyは
`www.` URLと重複finding集約に対応し、翻訳cacheはvariant/custom keyおよびhit/miss/eviction/size統計を公開します。

v2.9ではreceipt保存をbest-effort化し、SSR-safeなsubmission attemptにより通信失敗後も予約済みIDで再送できます。
Coreはabort・cursor循環・空page・件数上限に対応するpage iteratorとPublished recordの厳密検証を追加しました。
Azureの自由記述cursorはSHA-256検索指紋でqueryへ固定され、MongoDBのversion commitはtransaction非対応時に部分更新せず
fail-fastします。翻訳cacheはbackend障害をbypassまたはthrowするpolicyを選択できます。Release CIはmajor releaseを
伴わない破壊的public API変更を拒否し、npm provenanceとAPI migration noteを生成します。
