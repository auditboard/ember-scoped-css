# Changelog

## Release (2026-11-30)

* ember-scoped-css 3.5.4 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#431](https://github.com/auditboard/ember-scoped-css/pull/431) Point the runtime types at dist and lint the package with publint and attw ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-11-28)

* ember-scoped-css 3.5.3 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#428](https://github.com/auditboard/ember-scoped-css/pull/428) Add types for the vite, rollup and babel entry points ([@aklkv](https://github.com/aklkv))

#### Committers: 1
- Alexey Kulakov ([@aklkv](https://github.com/aklkv))

## Release (2026-09-09)

* ember-scoped-css 3.5.2 (patch)
* stylelint-ember-scoped-css 2.2.0 (minor)

#### :rocket: Enhancement
* `stylelint-ember-scoped-css`
  * [#422](https://github.com/auditboard/ember-scoped-css/pull/422) Lint inline <style scoped> blocks with a postcss custom syntax ([@tylerturdenpants](https://github.com/tylerturdenpants))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#424](https://github.com/auditboard/ember-scoped-css/pull/424) Find a scoped <style> regardless of what precedes it ([@tylerturdenpants](https://github.com/tylerturdenpants))

#### :house: Internal
* `ember-scoped-css`
  * [#426](https://github.com/auditboard/ember-scoped-css/pull/426) Move the <style> attribute helpers into style-tag.js ([@tylerturdenpants](https://github.com/tylerturdenpants))

#### Committers: 1
- Ryan Mark ([@tylerturdenpants](https://github.com/tylerturdenpants))

## Release (2026-09-01)

* ember-scoped-css 3.5.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#420](https://github.com/auditboard/ember-scoped-css/pull/420) Don't scope the An+B argument of positional pseudo-classes ([@wagenet](https://github.com/wagenet))

#### Committers: 1
- Peter Wagenet ([@wagenet](https://github.com/wagenet))

## Release (2026-08-13)

* ember-scoped-css 3.5.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#417](https://github.com/auditboard/ember-scoped-css/pull/417) Distribute concat over a nested if/unless branch's classes ([@adrianbw](https://github.com/adrianbw))

#### Committers: 1
- Adrian Bettridge-Wiese ([@adrianbw](https://github.com/adrianbw))

## Release (2026-08-13)

* ember-scoped-css 3.4.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#412](https://github.com/auditboard/ember-scoped-css/pull/412) Recurse into a class-building call among concat's own params ([@adrianbw](https://github.com/adrianbw))
  * [#411](https://github.com/auditboard/ember-scoped-css/pull/411) Extend class-building literal renaming to unless ([@adrianbw](https://github.com/adrianbw))
  * [#410](https://github.com/auditboard/ember-scoped-css/pull/410) Recurse into an if branch that is itself a class-building subexpression ([@adrianbw](https://github.com/adrianbw))
  * [#409](https://github.com/auditboard/ember-scoped-css/pull/409) Compile away concat when it is the outer call on the class attribute ([@adrianbw](https://github.com/adrianbw))
  * [#408](https://github.com/auditboard/ember-scoped-css/pull/408) Rename concat's literal params that reach the class attribute ([@adrianbw](https://github.com/adrianbw))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#416](https://github.com/auditboard/ember-scoped-css/pull/416) Fix registered custom property assignments ([@jacojoubert](https://github.com/jacojoubert))
  * [#407](https://github.com/auditboard/ember-scoped-css/pull/407) Rewrite if-literal class names in unquoted class attributes ([@adrianbw](https://github.com/adrianbw))

#### Committers: 2
- Adrian Bettridge-Wiese ([@adrianbw](https://github.com/adrianbw))
- Jaco Joubert ([@jacojoubert](https://github.com/jacojoubert))

## Release (2026-08-11)

* ember-scoped-css 3.3.0 (minor)
* stylelint-ember-scoped-css 2.1.0 (minor)

#### :rocket: Enhancement
* `stylelint-ember-scoped-css`
  * [#406](https://github.com/auditboard/ember-scoped-css/pull/406) Support stylelint 17 ([@wagenet](https://github.com/wagenet))
* `ember-scoped-css`
  * [#403](https://github.com/auditboard/ember-scoped-css/pull/403) Match the imported scopedClass form in the template-lint rule ([@adrianbw](https://github.com/adrianbw))
  * [#402](https://github.com/auditboard/ember-scoped-css/pull/402) Postfix every class passed to scopedClass() ([@adrianbw](https://github.com/adrianbw))

#### :memo: Documentation
* `ember-scoped-css`
  * [#404](https://github.com/auditboard/ember-scoped-css/pull/404) Update README.md ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 3
- Adrian Bettridge-Wiese ([@adrianbw](https://github.com/adrianbw))
- Peter Wagenet ([@wagenet](https://github.com/wagenet))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-07-22)

* ember-scoped-css 3.2.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#397](https://github.com/auditboard/ember-scoped-css/pull/397) feat: support additional roots across monorepo packages ([@alexraputa](https://github.com/alexraputa))

#### :memo: Documentation
* `ember-scoped-css`
  * [#399](https://github.com/auditboard/ember-scoped-css/pull/399) docs: rolldown / tsdown usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

#### Committers: 2
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- Alex Raputa ([@alexraputa](https://github.com/alexraputa))

## Release (2026-07-16)

* ember-scoped-css 3.1.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#395](https://github.com/auditboard/ember-scoped-css/pull/395) Add ember-scoped-css/types declaration entrypoint for tsconfig compilerOptions.types ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

#### Committers: 1
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

## Release (2026-07-02)

* ember-scoped-css 3.0.0 (major)
* stylelint-ember-scoped-css 2.0.0 (major)

#### :boom: Breaking Change
* `ember-scoped-css`, `stylelint-ember-scoped-css`
  * [#393](https://github.com/auditboard/ember-scoped-css/pull/393) feat: scope attribute selectors ([@adrianbw](https://github.com/adrianbw))

#### Committers: 1
- Adrian Bettridge-Wiese ([@adrianbw](https://github.com/adrianbw))

## Release (2026-03-23)

* ember-scoped-css 2.2.2 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#388](https://github.com/auditboard/ember-scoped-css/pull/388) Fix createRequire for colocated plugin ([@evoactivity](https://github.com/evoactivity))

#### Committers: 1
- Liam ([@evoactivity](https://github.com/evoactivity))

## Release (2026-03-23)

* ember-scoped-css 2.2.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#387](https://github.com/auditboard/ember-scoped-css/pull/387) Set explicit CWD for inline sass ([@TeriyakiBomb](https://github.com/TeriyakiBomb))

#### :memo: Documentation
* `ember-scoped-css`
  * [#386](https://github.com/auditboard/ember-scoped-css/pull/386) Move preprocessor section under the usage ([@evoactivity](https://github.com/evoactivity))
  * [#384](https://github.com/auditboard/ember-scoped-css/pull/384) Update readme for preprocessor instructions ([@evoactivity](https://github.com/evoactivity))

#### Committers: 2
- Ash Joseph ([@TeriyakiBomb](https://github.com/TeriyakiBomb))
- Liam Potter ([@evoactivity](https://github.com/evoactivity))

## Release (2026-03-21)

* ember-scoped-css 2.2.0 (minor)
* stylelint-ember-scoped-css 1.0.2 (patch)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#382](https://github.com/auditboard/ember-scoped-css/pull/382) Add CSS preprocessor support (SCSS/Sass/Less/Stylus) ([@evoactivity](https://github.com/evoactivity))

#### :house: Internal
* `ember-scoped-css`, `stylelint-ember-scoped-css`
  * [#383](https://github.com/auditboard/ember-scoped-css/pull/383) Fix broken tests ([@evoactivity](https://github.com/evoactivity))

#### Committers: 1
- Liam Potter ([@evoactivity](https://github.com/evoactivity))

## Release (2026-02-25)

* ember-scoped-css 2.1.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#373](https://github.com/auditboard/ember-scoped-css/pull/373) Allow /routes/ to be relevant ([@evoactivity](https://github.com/evoactivity))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#380](https://github.com/auditboard/ember-scoped-css/pull/380) Fix CSS file watching in Rollup/Vite ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- Liam Potter ([@evoactivity](https://github.com/evoactivity))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-12-05)

* ember-scoped-css 2.0.4 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#375](https://github.com/auditboard/ember-scoped-css/pull/375) Fix: allow scopedClass to be called in js/ts ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-12-02)

* ember-scoped-css 2.0.3 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#371](https://github.com/auditboard/ember-scoped-css/pull/371) Fix issue with template.gjs in a pod-folder ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-11-25)

* ember-scoped-css 2.0.2 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#369](https://github.com/auditboard/ember-scoped-css/pull/369) #368: Fix support for cjs babel.config files ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-11-07)

* ember-scoped-css 2.0.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#365](https://github.com/auditboard/ember-scoped-css/pull/365) Specify cjs extension for cjs exported modules ([@ts-micw](https://github.com/ts-micw))

#### Committers: 1
- [@ts-micw](https://github.com/ts-micw)

## Release (2025-11-05)

* ember-scoped-css 2.0.0 (major)
* stylelint-ember-scoped-css 1.0.1 (patch)
* v2-addon-ts-glint-2 1.0.0 (major)

#### :boom: Breaking Change
* `ember-scoped-css`, `v2-addon-ts-glint-2`
  * [#360](https://github.com/auditboard/ember-scoped-css/pull/360) Unify Public Build API ([@gossi](https://github.com/gossi))
* `ember-scoped-css`
  * [#362](https://github.com/auditboard/ember-scoped-css/pull/362) No default `@layer` name ([@gossi](https://github.com/gossi))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#359](https://github.com/auditboard/ember-scoped-css/pull/359) Fix reload problem with separate CSS files ([@gossi](https://github.com/gossi))

#### :memo: Documentation
* Other
  * [#357](https://github.com/auditboard/ember-scoped-css/pull/357) Address issue about import.meta.glob mentioned in #356 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `v2-addon-ts-glint-2`
  * [#347](https://github.com/auditboard/ember-scoped-css/pull/347) Demo `<style scoped>` in Glint 2 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-scoped-css`, `stylelint-ember-scoped-css`, `v2-addon-ts-glint-2`
  * [#364](https://github.com/auditboard/ember-scoped-css/pull/364) Update build deps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* Other
  * [#363](https://github.com/auditboard/ember-scoped-css/pull/363) Fix vite pods test ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`
  * [#358](https://github.com/auditboard/ember-scoped-css/pull/358) Switch from `esbuild` to `tsdown` for watch mode ([@gossi](https://github.com/gossi))

#### Committers: 2
- Thomas Gossmann ([@gossi](https://github.com/gossi))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-10-30)

* ember-scoped-css 1.1.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#353](https://github.com/auditboard/ember-scoped-css/pull/353) Fix issue with JS/TS not invalidating when CSS content changes ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :memo: Documentation
* Other
  * [#351](https://github.com/auditboard/ember-scoped-css/pull/351) Update README with scoped CSS example ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#350](https://github.com/auditboard/ember-scoped-css/pull/350) Revise installation and configuration sections in README ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#349](https://github.com/auditboard/ember-scoped-css/pull/349) Update README to remove outdated installation section ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`
  * [#345](https://github.com/auditboard/ember-scoped-css/pull/345) Closes [#342](https://github.com/soxhub/ember-scoped-css/issues/342): document @scope ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* Other
  * [#354](https://github.com/auditboard/ember-scoped-css/pull/354) Make release-plan use node 24 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`
  * [#337](https://github.com/auditboard/ember-scoped-css/pull/337) Refactor internal path management to prepare for windows support ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-10-23)

* ember-scoped-css 1.1.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#341](https://github.com/auditboard/ember-scoped-css/pull/341) Support inline scoped styles (enabling interpolation later) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-10-15)

* ember-scoped-css 1.0.2 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#340](https://github.com/auditboard/ember-scoped-css/pull/340) Fix support for more at-rules, (@counter-style, @position-try, @property, etc) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#339](https://github.com/auditboard/ember-scoped-css/pull/339) Fix @keyframe postfixing support ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#338](https://github.com/auditboard/ember-scoped-css/pull/338) Don't add scoping postfix to contents of `nth-of-type` psuedo-selector ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :memo: Documentation
* [#336](https://github.com/auditboard/ember-scoped-css/pull/336) Update README with bugfixes link ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* [#334](https://github.com/auditboard/ember-scoped-css/pull/334) Revise compatibility details in README ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-10-03)

* ember-scoped-css 1.0.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#332](https://github.com/auditboard/ember-scoped-css/pull/332) Don't unneedely decodeURIComponent ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-10-03)

* ember-scoped-css 1.0.0 (major)
* stylelint-ember-scoped-css 1.0.0 (major)

#### :boom: Breaking Change
* `ember-scoped-css`
  * [#328](https://github.com/auditboard/ember-scoped-css/pull/328) Drop support for hbs, ember-classic, webpack ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `stylelint-ember-scoped-css`
  * [#329](https://github.com/auditboard/ember-scoped-css/pull/329) Require Node 22.16+, update to ESLint 9 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#330](https://github.com/auditboard/ember-scoped-css/pull/330) Support `<style scoped>` ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :memo: Documentation
* `stylelint-ember-scoped-css`
  * [#326](https://github.com/auditboard/ember-scoped-css/pull/326) Improve README.md ([@mmun](https://github.com/mmun))

#### :house: Internal
* [#331](https://github.com/auditboard/ember-scoped-css/pull/331) Make v2-addon-bundled private ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- Martin Muñoz ([@mmun](https://github.com/mmun))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-09-04)

* stylelint-ember-scoped-css 0.2.0 (minor)

#### :rocket: Enhancement
* `stylelint-ember-scoped-css`
  * [#321](https://github.com/auditboard/ember-scoped-css/pull/321) Add stylelint-ember-scoped-css package ([@mmun](https://github.com/mmun))

#### :bug: Bug Fix
* `stylelint-ember-scoped-css`
  * [#325](https://github.com/auditboard/ember-scoped-css/pull/325) stylelint-ember-scoped-css: Consider :root to be scoped ([@mmun](https://github.com/mmun))

#### Committers: 1
- Martin Muñoz ([@mmun](https://github.com/mmun))

## Release (2025-09-03)

* ember-scoped-css 0.24.3 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#322](https://github.com/auditboard/ember-scoped-css/pull/322) Ignore testem ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-07-18)

* ember-scoped-css 0.24.2 (patch)
* ember-scoped-css-compat 10.2.3 (patch)

#### :bug: Bug Fix
* `ember-scoped-css-compat`, `ember-scoped-css`
  * [#317](https://github.com/auditboard/ember-scoped-css/pull/317) Update publish info ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-07-18)

* ember-scoped-css 0.24.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#315](https://github.com/soxhub/ember-scoped-css/pull/315) Be more specific with exports ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-07-17)

* ember-scoped-css 0.24.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`
  * [#313](https://github.com/soxhub/ember-scoped-css/pull/313) Internalize md5 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#307](https://github.com/soxhub/ember-scoped-css/pull/307) package.json: Fix typo in peer dependency declaration ([@Turbo87](https://github.com/Turbo87))

#### Committers: 2
- Tobias Bieniek ([@Turbo87](https://github.com/Turbo87))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-07-09)

* ember-scoped-css 0.23.6 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#311](https://github.com/soxhub/ember-scoped-css/pull/311) SOX-71085: Include pod route template .gjs in CSS output ([@jakebixby](https://github.com/jakebixby))

#### Committers: 1
- Jake Bixby ([@jakebixby](https://github.com/jakebixby))

## Release (2025-07-08)

* ember-scoped-css 0.23.5 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#309](https://github.com/soxhub/ember-scoped-css/pull/309) Add __vite-(browser-external) to the list if ignored paths for processing ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-06-30)

* ember-scoped-css 0.23.4 (patch)
* ember-scoped-css-compat 10.2.2 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#305](https://github.com/soxhub/ember-scoped-css/pull/305) Add vite pods, fix issue with styles specified from "additionalRoots" ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-scoped-css-compat`
  * [#303](https://github.com/soxhub/ember-scoped-css/pull/303) Add compat-embroider + vite test-app and some tests for things with hbs under vite ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-04-08)

* ember-scoped-css 0.23.3 (patch)
* ember-scoped-css-compat 10.2.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css-compat`, `ember-scoped-css`
  * [#294](https://github.com/soxhub/ember-scoped-css/pull/294) Fix issue where the vite-app scopedCSS plugin was running on library code ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* [#296](https://github.com/soxhub/ember-scoped-css/pull/296) Drop 4.4 from testing matrix ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-03-27)

ember-scoped-css 0.23.2 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#291](https://github.com/soxhub/ember-scoped-css/pull/291) fix incorrect assumption in fixFilename - you can have duplicates in path names (i.e. github CI) ([@mansona](https://github.com/mansona))
  * [#292](https://github.com/soxhub/ember-scoped-css/pull/292) allow babel to parse decorators ([@mansona](https://github.com/mansona))

#### Committers: 1
- Chris Manson ([@mansona](https://github.com/mansona))

## Release (2025-03-21)

ember-scoped-css 0.23.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`, `embroider-app`
  * [#287](https://github.com/soxhub/ember-scoped-css/pull/287) don't have ember-source as a dependency ([@mansona](https://github.com/mansona))

#### Committers: 1
- Chris Manson ([@mansona](https://github.com/mansona))

## Release (2025-03-19)

ember-scoped-css 0.23.0 (minor)
ember-scoped-css-compat 10.2.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css-compat`, `ember-scoped-css`
  * [#285](https://github.com/soxhub/ember-scoped-css/pull/285) add support for interop with other pipelines ([@mansona](https://github.com/mansona))

#### :house: Internal
* `ember-scoped-css-compat`, `ember-scoped-css`
  * [#284](https://github.com/soxhub/ember-scoped-css/pull/284) Fix repository field ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- Chris Manson ([@mansona](https://github.com/mansona))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-03-07)

ember-scoped-css 0.22.0 (minor)
ember-scoped-css-compat 10.1.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css-compat`, `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`, `v2-addon-ts`, `v2-addon`, `vite-app`
  * [#278](https://github.com/soxhub/ember-scoped-css/pull/278) Add support for Vite ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#282](https://github.com/soxhub/ember-scoped-css/pull/282) Upgrade unplugin ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* Other
  * [#281](https://github.com/soxhub/ember-scoped-css/pull/281) Update release-plan ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`, `v2-addon-ts`, `v2-addon`
  * [#280](https://github.com/soxhub/ember-scoped-css/pull/280) More devdeps updates ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css-compat`, `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`, `v2-addon-ts`, `v2-addon`
  * [#279](https://github.com/soxhub/ember-scoped-css/pull/279) Update devdeps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2025-01-08)

ember-scoped-css 0.21.6 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#273](https://github.com/soxhub/ember-scoped-css/pull/273) Fix static analysis for classic-app-behavior with the fake scoped-class helper ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-10-24)

ember-scoped-css 0.21.5 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#265](https://github.com/soxhub/ember-scoped-css/pull/265) Closes [#264](https://github.com/soxhub/ember-scoped-css/issues/264) - lots of deprecations logged in newer embers ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-07-19)

ember-scoped-css 0.21.4 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`, `embroider-app`
  * [#257](https://github.com/soxhub/ember-scoped-css/pull/257) Fix issue with gts detection when using embroider-webpack's rewritten-app. ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `classic-app`
  * [#252](https://github.com/soxhub/ember-scoped-css/pull/252) Add more gts tests ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-06-14)

ember-scoped-css 0.21.3 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#245](https://github.com/soxhub/ember-scoped-css/pull/245) Fix path fixing in the template-plugin ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-06-14)

ember-scoped-css 0.21.2 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#243](https://github.com/soxhub/ember-scoped-css/pull/243) Hit the file system 3 less times per template-using file (hbs, gjs, gts) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-06-14)

ember-scoped-css 0.21.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#241](https://github.com/soxhub/ember-scoped-css/pull/241) Remove find-up ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#240](https://github.com/soxhub/ember-scoped-css/pull/240) Try not to hit the filesystem on repeat modules when looking for the workspace root ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#239](https://github.com/soxhub/ember-scoped-css/pull/239) Improve build perf by 9% ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#235](https://github.com/soxhub/ember-scoped-css/pull/235) Closes [#176](https://github.com/soxhub/ember-scoped-css/issues/176), apps could have different names configured in environment.js ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `classic-app`, `pods-classic-app`
  * [#238](https://github.com/soxhub/ember-scoped-css/pull/238) Prepare for sharing tests between all the apps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-06-12)

ember-scoped-css 0.21.0 (minor)
ember-scoped-css-compat 10.0.2 (patch)

#### :rocket: Enhancement
* `ember-scoped-css`, `embroider-app`
  * [#234](https://github.com/soxhub/ember-scoped-css/pull/234) [Breaking]: remove the app-js-loader (embroider-webpack) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `embroider-app`, `pods-embroider-app`
  * [#233](https://github.com/soxhub/ember-scoped-css/pull/233) [Breaking]: Remove the appDependencyLoader (used for embroider-webpack) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `embroider-app`, `pods-embroider-app`, `v2-addon-ts`, `v2-addon`
  * [#206](https://github.com/soxhub/ember-scoped-css/pull/206) Supports pods-routes/templates/styles under webpack-embroider3 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-scoped-css-compat`, `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`, `v2-addon-ts`, `v2-addon`
  * [#232](https://github.com/soxhub/ember-scoped-css/pull/232) Use shared-workspace-lockfile=false to have more realistic peer situations. ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-06-11)

ember-scoped-css 0.20.0 (minor)
ember-scoped-css-compat 10.0.1 (patch)

#### :rocket: Enhancement
* `ember-scoped-css`, `classic-app`
  * [#226](https://github.com/soxhub/ember-scoped-css/pull/226) Add better error when `scoped-class` makes it way to runtime ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#225](https://github.com/soxhub/ember-scoped-css/pull/225) Fix mishandling of package lookup cache ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-scoped-css-compat`, `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`, `v2-addon-ts`
  * [#224](https://github.com/soxhub/ember-scoped-css/pull/224) Upgrade devdeps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* Other
  * [#223](https://github.com/soxhub/ember-scoped-css/pull/223) Remove overrides ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-06-06)

ember-scoped-css 0.19.1 (patch)

#### :bug: Bug Fix
* `ember-scoped-css`
  * [#211](https://github.com/soxhub/ember-scoped-css/pull/211) Fix template path transform issue with the app name had "app" in the name ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#216](https://github.com/soxhub/ember-scoped-css/pull/216) Remove noisy log ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-05-22)

ember-scoped-css-compat 10.0.0 (major)

#### :boom: Breaking Change
* `ember-scoped-css-compat`
  * [#208](https://github.com/soxhub/ember-scoped-css/pull/208) Force ember-scoped-css-compat-to-release ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* [#210](https://github.com/soxhub/ember-scoped-css/pull/210) Re-roll the lockfile to get the latest github-changelog ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2024-05-22)

ember-scoped-css 0.19.0 (minor)

#### :rocket: Enhancement
* `ember-scoped-css`, `classic-app`, `embroider-app`, `v2-addon`
  * [#207](https://github.com/soxhub/ember-scoped-css/pull/207) Upgrade babel-plugin-ember-template-compilation ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `v2-addon`
  * [#197](https://github.com/soxhub/ember-scoped-css/pull/197) (Breaking) Move the internal test v2 addon to `addon.gjs()`, dropping support for rollup-plugin-glimmer-template-tag ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `embroider-app`
  * [#195](https://github.com/soxhub/ember-scoped-css/pull/195) (Breaking) Drop support for 3.28 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`
  * [#186](https://github.com/soxhub/ember-scoped-css/pull/186) Loosen peer requirements ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#185](https://github.com/soxhub/ember-scoped-css/pull/185) (Breaking) Forbid renaming of scopedClass when importing it for types reasons ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `v2-addon`
  * [#205](https://github.com/soxhub/ember-scoped-css/pull/205) Remove ember template imports v3 from the libraries ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `embroider-app`, `pods-embroider-app`, `v2-addon`
  * [#204](https://github.com/soxhub/ember-scoped-css/pull/204) Upgrade other embroider dependencies ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `classic-app`
  * [#203](https://github.com/soxhub/ember-scoped-css/pull/203) Upgrade ember-resources ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#189](https://github.com/soxhub/ember-scoped-css/pull/189) Additional assertions in the classic test-app ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`
  * [#202](https://github.com/soxhub/ember-scoped-css/pull/202) Upgrade boilerplate runtime dependencies ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `embroider-app`, `pods-embroider-app`
  * [#201](https://github.com/soxhub/ember-scoped-css/pull/201) Upgrade @embroider/webpack ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* Other
  * [#200](https://github.com/soxhub/ember-scoped-css/pull/200) Root cleanup ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#188](https://github.com/soxhub/ember-scoped-css/pull/188) Split out the tests into a matrix so its easier to see which test app… ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#179](https://github.com/soxhub/ember-scoped-css/pull/179) Setup Release plan ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `embroider-app`
  * [#199](https://github.com/soxhub/ember-scoped-css/pull/199) Update @embroider/test-setup ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `classic-app`, `embroider-app`, `pods-classic-app`, `pods-embroider-app`, `v2-addon`
  * [#198](https://github.com/soxhub/ember-scoped-css/pull/198) Upgrade local ember-source to 5.8 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#194](https://github.com/soxhub/ember-scoped-css/pull/194) Use pnpm 9 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#192](https://github.com/soxhub/ember-scoped-css/pull/192) Upgrade CLI deps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#190](https://github.com/soxhub/ember-scoped-css/pull/190) Upgrade lint deps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#182](https://github.com/soxhub/ember-scoped-css/pull/182) Update lint dependencies ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#175](https://github.com/soxhub/ember-scoped-css/pull/175) Update core lint packages ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `embroider-app`
  * [#196](https://github.com/soxhub/ember-scoped-css/pull/196) Add ember 5.4 y 5.8 ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `classic-app`, `pods-classic-app`, `pods-embroider-app`
  * [#193](https://github.com/soxhub/ember-scoped-css/pull/193) Bump dev node ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `v2-addon`
  * [#191](https://github.com/soxhub/ember-scoped-css/pull/191) Upgrade babel deps ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`
  * [#187](https://github.com/soxhub/ember-scoped-css/pull/187) Add isRelevantFile tests ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#184](https://github.com/soxhub/ember-scoped-css/pull/184) Simplify babel build <-> real file correlation ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#178](https://github.com/soxhub/ember-scoped-css/pull/178) Refactor path utils, add a ton of tests around path manipulation ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
* `ember-scoped-css`, `pods-classic-app`, `pods-embroider-app`
  * [#183](https://github.com/soxhub/ember-scoped-css/pull/183) Remove custom fs exists util ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#181](https://github.com/soxhub/ember-scoped-css/pull/181) Remove stylelint ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)









## v0.9.0 (2023-05-29)

#### :boom: Breaking Change
* [#37](https://github.com/soxhub/ember-scoped-css/pull/37) Implemented scoped-class helper for classic app ([@candunaj](https://github.com/candunaj))

#### :rocket: Enhancement
* [#37](https://github.com/soxhub/ember-scoped-css/pull/37) Implemented scoped-class helper for classic app ([@candunaj](https://github.com/candunaj))

#### Committers: 1
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))


## v0.8.0 (2023-05-25)

#### :rocket: Enhancement
* [#33](https://github.com/soxhub/ember-scoped-css/pull/33) Support for classic apps ([@candunaj](https://github.com/candunaj))

#### Committers: 1
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))


## v0.7.0 (2023-05-16)

#### :boom: Breaking Change
* [#32](https://github.com/soxhub/ember-scoped-css/pull/32) simplify path to template-lint plugin ([@mansona](https://github.com/mansona))

#### :memo: Documentation
* [#22](https://github.com/soxhub/ember-scoped-css/pull/22) Added documentation ([@candunaj](https://github.com/candunaj))

#### Committers: 2
- Chris Manson ([@mansona](https://github.com/mansona))
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))

## v0.6.0 (2023-05-16)

#### :boom: Breaking Change
* [#31](https://github.com/soxhub/ember-scoped-css/pull/31) Fix naming of rollup plugins and helper functions in ember-scoped-css ([@candunaj](https://github.com/candunaj))

#### :rocket: Enhancement
* [#31](https://github.com/soxhub/ember-scoped-css/pull/31) Fix naming of rollup plugins and helper functions in ember-scoped-css ([@candunaj](https://github.com/candunaj))

#### Committers: 1
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))


## v0.5.0 (2023-05-12)

#### :rocket: Enhancement
* [#28](https://github.com/soxhub/ember-scoped-css/pull/28) Added support for co-located css for gts files ([@candunaj](https://github.com/candunaj))

#### Committers: 1
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))


## v0.4.1 (2023-05-03)

#### :rocket: Enhancement
* [#27](https://github.com/soxhub/ember-scoped-css/pull/27) Added documentation for ember-scoped-helper rule ([@candunaj](https://github.com/candunaj))

#### Committers: 1
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))


## v0.4.0 (2023-05-02)

#### :rocket: Enhancement
* [#26](https://github.com/soxhub/ember-scoped-css/pull/26) Add a lint rule for the correct usage of scoped-class helper ([@candunaj](https://github.com/candunaj))

#### Committers: 1
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))


## v0.3.0 (2023-04-26)

#### :boom: Breaking Change
* [#25](https://github.com/soxhub/ember-scoped-css/pull/25) Remove forked ember-template-imports dependency from ember-scoped-css ([@candunaj](https://github.com/candunaj))

#### :rocket: Enhancement
* [#21](https://github.com/soxhub/ember-scoped-css/pull/21) Scoped class helper ([@candunaj](https://github.com/candunaj))
* [#18](https://github.com/soxhub/ember-scoped-css/pull/18) scoped-class helper with multiple classes ([@candunaj](https://github.com/candunaj))
* [#16](https://github.com/soxhub/ember-scoped-css/pull/16) Fix getPostfix to work with relative paths to files ([@candunaj](https://github.com/candunaj))
* [#12](https://github.com/soxhub/ember-scoped-css/pull/12) Scoped class ([@candunaj](https://github.com/candunaj))
* [#3](https://github.com/soxhub/ember-scoped-css/pull/3) Support V2 addon ([@candunaj](https://github.com/candunaj))

#### :bug: Bug Fix
* [#24](https://github.com/soxhub/ember-scoped-css/pull/24) Fix sourcemaps for JS files that are modified by ember-scoped-css ([@candunaj](https://github.com/candunaj))
* [#20](https://github.com/soxhub/ember-scoped-css/pull/20) Preserve white spaces before and after renamed class ([@candunaj](https://github.com/candunaj))
* [#17](https://github.com/soxhub/ember-scoped-css/pull/17) Implemented replace classes in concat statement ([@candunaj](https://github.com/candunaj))

#### :house: Internal
* [#23](https://github.com/soxhub/ember-scoped-css/pull/23) Add linting for the ember-scoped-css package ([@mansona](https://github.com/mansona))
* [#11](https://github.com/soxhub/ember-scoped-css/pull/11) add a simple test-fixture ([@mansona](https://github.com/mansona))
* [#10](https://github.com/soxhub/ember-scoped-css/pull/10) ember-style-loader ([@candunaj](https://github.com/candunaj))
* [#8](https://github.com/soxhub/ember-scoped-css/pull/8) test-app, test-addon -> embroider-app, v2-addon ([@candunaj](https://github.com/candunaj))
* [#7](https://github.com/soxhub/ember-scoped-css/pull/7) Live reload css moved to @embroider/webpack ([@candunaj](https://github.com/candunaj))
* [#6](https://github.com/soxhub/ember-scoped-css/pull/6) Live reloading imported css styles. ([@candunaj](https://github.com/candunaj))
* [#5](https://github.com/soxhub/ember-scoped-css/pull/5) Live reload imported css ([@candunaj](https://github.com/candunaj))
* [#2](https://github.com/soxhub/ember-scoped-css/pull/2) Add unit tests ([@candunaj](https://github.com/candunaj))

#### Committers: 2
- Chris Manson ([@mansona](https://github.com/mansona))
- Stanislav Dunajcan (Stan) ([@candunaj](https://github.com/candunaj))

