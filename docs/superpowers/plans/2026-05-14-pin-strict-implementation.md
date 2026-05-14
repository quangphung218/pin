# Pin Strict Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the `@quangphung218/pin` web component from `scalable-software/component.template` with a strict specification-driven, test-first commit history.

**Architecture:** The component is driven by `specifications/pin.specifications.json`. Metadata defines public vocabulary, validation enforces value domains, `Pin` owns state/operations/events/gestures, the template realizes composition, CSS realizes presentation, and tests verify each layer in policy order.

**Tech Stack:** TypeScript, Web Components, `@scalable.software/component`, Jasmine, Karma, TypeDoc, GitHub Actions.

---

## File Structure

Create:

- `docs/superpowers/specs/2026-05-14-pin-design.md`
- `docs/superpowers/plans/2026-05-14-pin-strict-implementation.md`
- `specifications/pin.specifications.json`
- `src/pin.meta.ts`
- `src/pin.validation.ts`
- `src/pin.ts`
- `src/pin.template.html`
- `src/pin.style.css`
- `test/unit/pin.meta.test.ts`
- `test/unit/pin.validation.test.ts`
- `test/unit/pin.test.ts`

Remove after replacements are committed:

- `specifications/component.specifications.json`
- `src/component.meta.ts`
- `src/component.ts`
- `src/component.template.html`
- `src/component.style.css`
- `test/unit/component.meta.test.ts`
- `test/unit/component.test.ts`

Modify:

- `package.json`
- `tsconfig.build.json`
- `tsconfig.test.json`
- `wallaby.js`
- `karma.conf.js`
- `importmap/importmap.build.js`
- `importmap/importmap.test.js`
- `demo/index.js`
- `demo/html.style.css`
- `README.md`
- `src/index.ts`

## Global Rules

- [ ] Work from `main` only for initialization commits.
- [ ] Create one feature branch per feature.
- [ ] Do not commit behavioral implementation without the adjacent failing test commit.
- [ ] Every behavioral `FAIL` commit must be verified failing before commit.
- [ ] Every behavioral `PASS` commit must be verified passing before commit.
- [ ] Use only canonical prefixes from the template workflow policy.
- [ ] Preserve exact naming transformations from specification to metadata, validation, component API, tests, and commits.
- [ ] Run `npm test`, `npm run build`, and `npm run document` at every behavioral feature close.

## Task 1: Create Repository From Template

**Files:**

- Remote: `https://github.com/quangphung218/pin`
- Local: `/Users/quangphung/Documents/GitHub/pin`

- [x] **Step 1: Delete previous repository and local checkout**

Run:

```bash
gh repo delete quangphung218/pin --yes
rm -rf /Users/quangphung/Documents/GitHub/pin
```

Expected: GitHub repository and local checkout are removed.

- [x] **Step 2: Create public GitHub repository from template**

Run:

```bash
gh repo create quangphung218/pin --public --template scalable-software/component.template --clone
```

Expected: repository exists at `https://github.com/quangphung218/pin` and local clone exists at `/Users/quangphung/Documents/GitHub/pin`.

- [x] **Step 3: Verify template checkout**

Run:

```bash
git status --short --branch
git remote -v
git log --oneline --decorate -5
```

Expected: clean `main`, remote `origin` points to `https://github.com/quangphung218/pin.git`, initial template commit exists.

## Task 2: Baseline Install And Test

**Files:** no source changes.

- [x] **Step 1: Install dependencies**

Run:

```bash
npm install
```

Expected: dependencies install and `package-lock.json` is created or updated if npm requires it.

- [x] **Step 2: Run baseline test**

Run:

```bash
npm test
```

Expected: scaffold tests pass before any component rename.

- [x] **Step 3: Commit lockfile if created or changed**

Run:

```bash
git status --short
git add package-lock.json
git commit -m "PACKAGE: Add npm lockfile"
```

Expected: commit only if `package-lock.json` exists as a new or modified file. If there is no lockfile change, skip this commit.

**Result:** `npm install` completed successfully and created `package-lock.json`. `npm test` completed successfully with `TOTAL: 23 SUCCESS`. The lockfile was committed as `d6083f4 PACKAGE: Add npm lockfile`.

## Task 3: Add Design And Strict Plan

**Files:**

- Create: `docs/superpowers/specs/2026-05-14-pin-design.md`
- Create: `docs/superpowers/plans/2026-05-14-pin-strict-implementation.md`

- [ ] **Step 1: Commit design document**

Commit:

```bash
git add docs/superpowers/specs/2026-05-14-pin-design.md
git commit -m "DOCUMENTATION: Add pin implementation design"
```

- [ ] **Step 2: Commit strict implementation plan**

Commit:

```bash
git add docs/superpowers/plans/2026-05-14-pin-strict-implementation.md
git commit -m "DOCUMENTATION: Add strict pin implementation plan"
```

## Task 4: Project Initialization Commits On Main

**Files:**

- Create: `specifications/pin.specifications.json`
- Modify: package/config/importmap/demo/source/test/readme files listed above.

### Commit Matrix

- [x] `SPECIFICATIONS: Add pin specifications`
- [x] `PACKAGE: Update package metadata`
- [x] `CONFIG: Update TypeScript package paths`
- [x] `CONFIG: Update browser import maps`
- [x] `CONFIG: Update Karma report metadata`
- [x] `CONFIG: Update Wallaby package paths`
- [x] `TYPES: Rename component source files to pin`
- [x] `CONFIG: Rename unit test files to pin`
- [x] `CONFIG: Update demo bootstrap`
- [x] `CONFIG: Update demo stylesheet selector`
- [x] `DOCUMENTATION: Update README for pin`
- [x] `DOCUMENTATION: Regenerate API Docs`

### Verification

- [x] Run `npm test`.
- [x] Run `npm run build`.
- [x] Expected: renamed scaffold still passes and generated docs are not stale.

**Result:** Project initialization completed on `main` with the package renamed to `@quangphung218/pin`, the scaffold component renamed to `Pin`, the custom element tag set to `pin-button`, and the canonical contract recorded in `specifications/pin.specifications.json`. No visibility or status behavior was implemented. `npm run document` completed successfully and regenerated API docs for the renamed scaffold. `npm test` completed successfully with `TOTAL: 23 SUCCESS`, and `npm run build` completed successfully.

## Task 5: Feature Branch `feature/visibility-control`

**Goal:** Implement visibility state, hide/show operations, onhide/onshow events, and hidden presentation.

### Strict Commit Matrix

- [ ] `COMPOSITION: \`pin.root\` contains \`div.icon\` -> FAIL`
- [ ] `COMPOSITION: \`pin.root\` contains \`div.icon\` -> PASS`
- [ ] `COMPOSITION: \`div.icon\` contains \`svg.unpinned\` -> FAIL`
- [ ] `COMPOSITION: \`div.icon\` contains \`svg.unpinned\` -> PASS`
- [ ] `STYLE: Define \`:host\` style`
- [ ] `STYLE: Define \`.icon\` style`
- [ ] `STYLE: Define \`svg\` style`
- [ ] `STATE: \`Attributes.VISIBILITY\` and \`State.VISIBILITY\` exists -> FAIL`
- [ ] `STATE: \`Attributes.VISIBILITY\` and \`State.VISIBILITY\` exists -> PASS`
- [ ] `STATE: \`Visibility\` exists -> FAIL`
- [ ] `STATE: \`Visibility\` exists -> PASS`
- [ ] `STATE: \`Visibility.VISIBLE\` exists -> FAIL`
- [ ] `STATE: \`Visibility.VISIBLE\` exists -> PASS`
- [ ] `STATE: \`Visibility.HIDDEN\` exists -> FAIL`
- [ ] `STATE: \`Visibility.HIDDEN\` exists -> PASS`
- [ ] `STATE: \`pin.visibility\` getter exists -> FAIL`
- [ ] `STATE: \`pin.visibility\` getter exists -> PASS`
- [ ] `STATE: \`pin.visibility\` getter returns \`Visibility.VISIBLE\` -> FAIL`
- [ ] `STATE: \`pin.visibility\` getter returns \`Visibility.VISIBLE\` -> PASS`
- [ ] `STATE: \`pin.visibility\` setter exists -> FAIL`
- [ ] `STATE: \`pin.visibility\` setter exists -> PASS`
- [ ] `STATE: set \`pin.visibility\` to \`Visibility.HIDDEN\` updates state -> FAIL`
- [ ] `STATE: set \`pin.visibility\` to \`Visibility.HIDDEN\` updates state -> PASS`
- [ ] `STATE: set \`pin.visibility\` to \`null\` updates state to \`Visibility.VISIBLE\` -> FAIL`
- [ ] `STATE: set \`pin.visibility\` to \`null\` updates state to \`Visibility.VISIBLE\` -> PASS`
- [ ] `STATE: set \`pin.visibility\` to \`Visibility.HIDDEN\` updates attribute -> FAIL`
- [ ] `STATE: set \`pin.visibility\` to \`Visibility.HIDDEN\` updates attribute -> PASS`
- [ ] `STATE: set \`visibility\` attribute to \`Visibility.HIDDEN\` updates state -> FAIL`
- [ ] `STATE: set \`visibility\` attribute to \`Visibility.HIDDEN\` updates state -> PASS`
- [ ] `VALIDATION: \`Validate.visibility\` static method exists -> FAIL`
- [ ] `VALIDATION: \`Validate.visibility\` static method exists -> PASS`
- [ ] `VALIDATION: \`Validate.visibility(value)\` accepts \`Visibility.VISIBLE\` -> FAIL`
- [ ] `VALIDATION: \`Validate.visibility(value)\` accepts \`Visibility.VISIBLE\` -> PASS`
- [ ] `VALIDATION: \`Validate.visibility(value)\` accepts \`Visibility.HIDDEN\` -> FAIL`
- [ ] `VALIDATION: \`Validate.visibility(value)\` accepts \`Visibility.HIDDEN\` -> PASS`
- [ ] `VALIDATION: \`Validate.visibility(value)\` throws error if \`value\` is \`invalid\` -> FAIL`
- [ ] `VALIDATION: \`Validate.visibility(value)\` throws error if \`value\` is \`invalid\` -> PASS`
- [ ] `VALIDATION: set \`pin.visibility\` to \`invalid\` throws error -> FAIL`
- [ ] `VALIDATION: set \`pin.visibility\` to \`invalid\` throws error -> PASS`
- [ ] `OPERATION: \`Operation.HIDE\` exists -> FAIL`
- [ ] `OPERATION: \`Operation.HIDE\` exists -> PASS`
- [ ] `OPERATION: \`Operation.SHOW\` exists -> FAIL`
- [ ] `OPERATION: \`Operation.SHOW\` exists -> PASS`
- [ ] `OPERATION: \`pin.hide\` method exists -> FAIL`
- [ ] `OPERATION: \`pin.hide\` method exists -> PASS`
- [ ] `OPERATION: Invoke \`pin.hide\` sets \`pin.visibility\` to \`Visibility.HIDDEN\` -> FAIL`
- [ ] `OPERATION: Invoke \`pin.hide\` sets \`pin.visibility\` to \`Visibility.HIDDEN\` -> PASS`
- [ ] `OPERATION: \`pin.show\` method exists -> FAIL`
- [ ] `OPERATION: \`pin.show\` method exists -> PASS`
- [ ] `OPERATION: Invoke \`pin.show\` when \`pin.visibility\` is \`Visibility.HIDDEN\` sets \`pin.visibility\` to \`Visibility.VISIBLE\` -> FAIL`
- [ ] `OPERATION: Invoke \`pin.show\` when \`pin.visibility\` is \`Visibility.HIDDEN\` sets \`pin.visibility\` to \`Visibility.VISIBLE\` -> PASS`
- [ ] `EVENT: \`Event.ON_HIDE\` exists -> FAIL`
- [ ] `EVENT: \`Event.ON_HIDE\` exists -> PASS`
- [ ] `EVENT: \`Event.ON_SHOW\` exists -> FAIL`
- [ ] `EVENT: \`Event.ON_SHOW\` exists -> PASS`
- [ ] `EVENT: \`pin.onhide\` setter exists -> FAIL`
- [ ] `EVENT: \`pin.onhide\` setter exists -> PASS`
- [ ] `EVENT: \`pin.onhide\` listener is called when \`pin.visibility\` changes from \`Visibility.VISIBLE\` to \`Visibility.HIDDEN\` -> FAIL`
- [ ] `EVENT: \`pin.onhide\` listener is called when \`pin.visibility\` changes from \`Visibility.VISIBLE\` to \`Visibility.HIDDEN\` -> PASS`
- [ ] `EVENT: When \`pin.onhide\` listener is called then it is called with \`{ detail: { visibility: Visibility.HIDDEN } }\` -> FAIL`
- [ ] `EVENT: When \`pin.onhide\` listener is called then it is called with \`{ detail: { visibility: Visibility.HIDDEN } }\` -> PASS`
- [ ] `EVENT: \`pin.onshow\` setter exists -> FAIL`
- [ ] `EVENT: \`pin.onshow\` setter exists -> PASS`
- [ ] `EVENT: \`pin.onshow\` listener is called when \`pin.visibility\` changes from \`Visibility.HIDDEN\` to \`Visibility.VISIBLE\` -> FAIL`
- [ ] `EVENT: \`pin.onshow\` listener is called when \`pin.visibility\` changes from \`Visibility.HIDDEN\` to \`Visibility.VISIBLE\` -> PASS`
- [ ] `EVENT: When \`pin.onshow\` listener is called then it is called with \`{ detail: { visibility: Visibility.VISIBLE } }\` -> FAIL`
- [ ] `EVENT: When \`pin.onshow\` listener is called then it is called with \`{ detail: { visibility: Visibility.VISIBLE } }\` -> PASS`
- [ ] `STYLE: Add \`:host([visibility="hidden"])\` style`
- [ ] `DOCUMENTATION: Generate API Docs`
- [ ] `FEATURE: Visibility Control`

### Verification

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Run `npm run document`.
- [ ] Merge feature branch into `main` with the `FEATURE: Visibility Control` boundary preserved.

## Task 6: Feature Branch `feature/pin-unpin`

**Goal:** Implement status state, pin/unpin/toggle operations, onpin/onunpin events, click gesture, and pinned/unpinned presentation.

### Strict Commit Matrix

- [ ] `COMPOSITION: \`div.icon\` contains \`svg.pinned\` -> FAIL`
- [ ] `COMPOSITION: \`div.icon\` contains \`svg.pinned\` -> PASS`
- [ ] `STATE: \`Attributes.STATUS\` and \`State.STATUS\` exists -> FAIL`
- [ ] `STATE: \`Attributes.STATUS\` and \`State.STATUS\` exists -> PASS`
- [ ] `STATE: \`Status\` exists -> FAIL`
- [ ] `STATE: \`Status\` exists -> PASS`
- [ ] `STATE: \`Status.PINNED\` exists -> FAIL`
- [ ] `STATE: \`Status.PINNED\` exists -> PASS`
- [ ] `STATE: \`Status.UNPINNED\` exists -> FAIL`
- [ ] `STATE: \`Status.UNPINNED\` exists -> PASS`
- [ ] `STATE: \`pin.status\` getter exists -> FAIL`
- [ ] `STATE: \`pin.status\` getter exists -> PASS`
- [ ] `STATE: \`pin.status\` getter returns \`Status.UNPINNED\` -> FAIL`
- [ ] `STATE: \`pin.status\` getter returns \`Status.UNPINNED\` -> PASS`
- [ ] `STATE: \`status\` attribute exists -> FAIL`
- [ ] `STATE: \`status\` attribute exists -> PASS`
- [ ] `STATE: \`status\` attribute is \`Status.UNPINNED\` -> FAIL`
- [ ] `STATE: \`status\` attribute is \`Status.UNPINNED\` -> PASS`
- [ ] `STATE: \`pin.status\` setter exists -> FAIL`
- [ ] `STATE: \`pin.status\` setter exists -> PASS`
- [ ] `STATE: set \`pin.status\` to \`Status.PINNED\` updates state -> FAIL`
- [ ] `STATE: set \`pin.status\` to \`Status.PINNED\` updates state -> PASS`
- [ ] `STATE: set \`pin.status\` to \`Status.PINNED\` updates attribute -> FAIL`
- [ ] `STATE: set \`pin.status\` to \`Status.PINNED\` updates attribute -> PASS`
- [ ] `STATE: set \`status\` attribute to \`Status.PINNED\` updates state -> FAIL`
- [ ] `STATE: set \`status\` attribute to \`Status.PINNED\` updates state -> PASS`
- [ ] `VALIDATION: \`Validate.status\` static method exists -> FAIL`
- [ ] `VALIDATION: \`Validate.status\` static method exists -> PASS`
- [ ] `VALIDATION: \`Validate.status(value)\` accepts \`Status.PINNED\` -> FAIL`
- [ ] `VALIDATION: \`Validate.status(value)\` accepts \`Status.PINNED\` -> PASS`
- [ ] `VALIDATION: \`Validate.status(value)\` accepts \`Status.UNPINNED\` -> FAIL`
- [ ] `VALIDATION: \`Validate.status(value)\` accepts \`Status.UNPINNED\` -> PASS`
- [ ] `VALIDATION: \`Validate.status(value)\` throws error if \`value\` is \`invalid\` -> FAIL`
- [ ] `VALIDATION: \`Validate.status(value)\` throws error if \`value\` is \`invalid\` -> PASS`
- [ ] `VALIDATION: set \`pin.status\` to \`invalid\` throws error -> FAIL`
- [ ] `VALIDATION: set \`pin.status\` to \`invalid\` throws error -> PASS`
- [ ] `OPERATION: \`Operation.PIN\` exists -> FAIL`
- [ ] `OPERATION: \`Operation.PIN\` exists -> PASS`
- [ ] `OPERATION: \`Operation.UNPIN\` exists -> FAIL`
- [ ] `OPERATION: \`Operation.UNPIN\` exists -> PASS`
- [ ] `OPERATION: \`pin.pin\` method exists -> FAIL`
- [ ] `OPERATION: \`pin.pin\` method exists -> PASS`
- [ ] `OPERATION: Invoke \`pin.pin\` sets \`pin.status\` to \`Status.PINNED\` -> FAIL`
- [ ] `OPERATION: Invoke \`pin.pin\` sets \`pin.status\` to \`Status.PINNED\` -> PASS`
- [ ] `OPERATION: \`pin.unpin\` method exists -> FAIL`
- [ ] `OPERATION: \`pin.unpin\` method exists -> PASS`
- [ ] `OPERATION: Invoke \`pin.unpin\` when \`pin.status\` is \`Status.PINNED\` sets \`pin.status\` to \`Status.UNPINNED\` -> FAIL`
- [ ] `OPERATION: Invoke \`pin.unpin\` when \`pin.status\` is \`Status.PINNED\` sets \`pin.status\` to \`Status.UNPINNED\` -> PASS`
- [ ] `OPERATION: \`Operation.TOGGLE\` exists -> FAIL`
- [ ] `OPERATION: \`Operation.TOGGLE\` exists -> PASS`
- [ ] `OPERATION: \`pin.toggle\` method exists -> FAIL`
- [ ] `OPERATION: \`pin.toggle\` method exists -> PASS`
- [ ] `OPERATION: Invoke \`pin.toggle\` toggles \`pin.status\` from \`Status.UNPINNED\` to \`Status.PINNED\` and visa versa -> FAIL`
- [ ] `OPERATION: Invoke \`pin.toggle\` toggles \`pin.status\` from \`Status.UNPINNED\` to \`Status.PINNED\` and visa versa -> PASS`
- [ ] `EVENT: \`Event.ON_PIN\` exists -> FAIL`
- [ ] `EVENT: \`Event.ON_PIN\` exists -> PASS`
- [ ] `EVENT: \`Event.ON_UNPIN\` exists -> FAIL`
- [ ] `EVENT: \`Event.ON_UNPIN\` exists -> PASS`
- [ ] `EVENT: \`pin.onpin\` setter exists -> FAIL`
- [ ] `EVENT: \`pin.onpin\` setter exists -> PASS`
- [ ] `EVENT: \`pin.onpin\` listener is called when \`pin.status\` changes from \`Status.UNPINNED\` to \`Status.PINNED\` -> FAIL`
- [ ] `EVENT: \`pin.onpin\` listener is called when \`pin.status\` changes from \`Status.UNPINNED\` to \`Status.PINNED\` -> PASS`
- [ ] `EVENT: When \`pin.onpin\` listener is called then it is called with \`{ detail: { status: Status.PINNED } }\` -> FAIL`
- [ ] `EVENT: When \`pin.onpin\` listener is called then it is called with \`{ detail: { status: Status.PINNED } }\` -> PASS`
- [ ] `EVENT: \`pin.onunpin\` setter exists -> FAIL`
- [ ] `EVENT: \`pin.onunpin\` setter exists -> PASS`
- [ ] `EVENT: \`pin.onunpin\` listener is called when \`pin.status\` changes from \`Status.PINNED\` to \`Status.UNPINNED\` -> FAIL`
- [ ] `EVENT: \`pin.onunpin\` listener is called when \`pin.status\` changes from \`Status.PINNED\` to \`Status.UNPINNED\` -> PASS`
- [ ] `EVENT: When \`pin.onunpin\` listener is called then it is called with \`{ detail: { status: Status.UNPINNED } }\` -> FAIL`
- [ ] `EVENT: When \`pin.onunpin\` listener is called then it is called with \`{ detail: { status: Status.UNPINNED } }\` -> PASS`
- [ ] `STYLE: Add \`.unpinned\` style`
- [ ] `STYLE: Add \`.pinned\` style`
- [ ] `STYLE: Add \`:host([status="unpinned"]) .pinned\` style`
- [ ] `STYLE: Add \`:host([status="unpinned"]) .unpinned\` style`
- [ ] `STYLE: Add \`:host([status="pinned"]) .pinned\` style`
- [ ] `STYLE: Add \`:host([status="pinned"]) .unpinned\` style`
- [ ] `STYLE: Add \`:host([status="pinned"]) .icon\` style`
- [ ] `GESTURE: \`Gesture.CLICK\` exists -> FAIL`
- [ ] `GESTURE: \`Gesture.CLICK\` exists -> PASS`
- [ ] `COMPOSITION: \`pin.elements.icon\` is a cached reference to the \`div\` with class \`icon\` -> FAIL`
- [ ] `COMPOSITION: \`pin.elements.icon\` is a cached reference to the \`div\` with class \`icon\` -> PASS`
- [ ] `GESTURE: \`Gesture.CLICK\` on \`div\` with class \`icon\` toggle \`pin.status\` from \`Status.UNPINNED\` to \`Status.PINNED\` and visa versa -> FAIL`
- [ ] `GESTURE: \`Gesture.CLICK\` on \`div\` with class \`icon\` toggle \`pin.status\` from \`Status.UNPINNED\` to \`Status.PINNED\` and visa versa -> PASS`
- [ ] `DOCUMENTATION: Generate API Docs`
- [ ] `FEATURE: Pin and Unpin`

## Task 7: Feature Branch `feature/hover-responsiveness`

- [ ] `STYLE: Add \`@media (hover: hover) .icon:hover\` style`
- [ ] `STYLE: Add \`@media (hover: hover) .icon:hover svg\` style`
- [ ] `FEATURE: Hover Responsiveness`

## Task 8: Feature Branch `feature/theme-compatibility`

- [ ] `STYLE: Add \`@media (prefers-color-scheme: dark) :host\` style`
- [ ] `STYLE: Add \`@media (prefers-color-scheme: dark) :host([status="pinned"])\` style`
- [ ] `STYLE: Add \`@media (prefers-color-scheme: dark) .icon:hover\` style`
- [ ] `STYLE: Add \`@media (prefers-color-scheme: dark) .icon:hover svg\` style`
- [ ] `FEATURE: Theme Compatibility`

## Task 9: Final Documentation, Demo, And Publish Readiness

- [ ] `DOCUMENTATION: Generate final API Docs`
- [ ] `DOCUMENTATION: Update pin usage guide`
- [ ] `CONFIG: Update demo markup`

## Task 10: Push Main

- [ ] Confirm clean worktree.
- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Run `npm run document`.
- [ ] Push `main` to `origin`.

## Self-Review

- Spec coverage: all four business requirements map to feature branches.
- Placeholder scan: every implementation phase is named and mapped to a concrete task or commit matrix.
- Type consistency: component names use `Pin`, tag uses `pin-button`, package uses `@quangphung218/pin`, state types use `Visibility` and `Status`.
- Policy consistency: behavior uses `FAIL/PASS`; CSS-only features use `STYLE -> FEATURE`; documentation closes behavioral features.
