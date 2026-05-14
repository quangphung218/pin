# Pin Component Design

## Goal

Create a public GitHub repository `quangphung218/pin` from `scalable-software/component.template` and implement a strict policy-compliant `Pin` web component package named `@quangphung218/pin`.

The component provides a reusable pin button that can be shown or hidden programmatically, toggled between pinned and unpinned states by API or click gesture, styled for hover feedback, and adapted automatically to light and dark themes.

## Source Requirements

The implementation is derived from:

- `pin.requirements.pdf`
- `Design.pdf`
- `scalable-software/component.template`
- `.claude/context/*` implementation policies from the template repository
- `specifications/component.specification.schema.json`

## Repository Contract

- GitHub repository: `quangphung218/pin`
- Visibility: public
- Template source: `scalable-software/component.template`
- Local checkout: `/Users/quangphung/Documents/GitHub/pin`
- Package name: `@quangphung218/pin`
- Component class: `Pin`
- Custom element tag: `pin-button`
- Specification file: `specifications/pin.specifications.json`

## Component Specification

The specification is the source of truth. Implementation, tests, documentation, and commit history must remain traceable to it.

### Composition

- `template`
  - Root component template.
  - `id` is `pin-button`.
  - Contains `div.icon`.
- `div.icon`
  - Interactive visual button surface.
  - Contains `svg.unpinned` and `svg.pinned`.
  - `cached: true` because click gesture wiring attaches to it.
- `svg.unpinned`
  - Icon shown when `status` is `unpinned`.
- `svg.pinned`
  - Icon shown when `status` is `pinned`.

### States

- `visibility`
  - Type: `Visibility`
  - Values: `visible`, `hidden`
  - Default: `visible`
  - Writable: yes
  - Attribute-backed: yes
  - Attribute optional: yes
  - DOM absence represents default visible state.
- `status`
  - Type: `Status`
  - Values: `pinned`, `unpinned`
  - Default: `unpinned`
  - Writable: yes
  - Attribute-backed: yes
  - Attribute optional: no
  - DOM attribute must always explicitly exist.

### Operations

- `hide`: sets `visibility` to `hidden`.
- `show`: sets `visibility` to `visible`.
- `pin`: sets `status` to `pinned`.
- `unpin`: sets `status` to `unpinned`.
- `toggle`: switches `status` between `pinned` and `unpinned`.

Operations must remain thin and delegate through authoritative state setters.

### Events

- `onhide`
  - Fired after accepted transition to `Visibility.HIDDEN`.
  - Payload: `{ detail: { visibility: Visibility.HIDDEN } }`
- `onshow`
  - Fired after accepted transition to `Visibility.VISIBLE`.
  - Payload: `{ detail: { visibility: Visibility.VISIBLE } }`
- `onpin`
  - Fired after accepted transition to `Status.PINNED`.
  - Payload: `{ detail: { status: Status.PINNED } }`
- `onunpin`
  - Fired after accepted transition to `Status.UNPINNED`.
  - Payload: `{ detail: { status: Status.UNPINNED } }`

Events must be emitted through `_dispatchEvent(eventName, eventInit)`, after validation, guard, mutation, and reflection. No event is emitted for no-op transitions.

### Gestures

- `click`
  - Behavioral gesture.
  - Runtime metadata: `Gesture.CLICK`.
  - Target: `div.icon`.
  - Handler: `_handleClick`.
  - Behavior: invokes `toggle()`.
- `hover`
  - Visual gesture.
  - CSS-only.
  - Must not appear in runtime `Gesture` metadata.
  - Must not mutate state or dispatch events.

### Theme Compatibility

Theme compatibility is CSS-only and implemented with `@media (prefers-color-scheme: dark)`.

Theme changes must not require JavaScript, state changes, operation calls, or event dispatch.

## Implementation Architecture

### Metadata

`src/pin.meta.ts` defines:

- `Tag = "pin-button"`
- `CSS = "pin.style.css"`
- `Attributes`
  - `VISIBILITY = "visibility"`
  - `STATUS = "status"`
- `State`
  - spreads `Attributes`
- `Visibility`
  - `VISIBLE = "visible"`
  - `HIDDEN = "hidden"`
- `Status`
  - `PINNED = "pinned"`
  - `UNPINNED = "unpinned"`
- `Operation`
  - `HIDE`, `SHOW`, `PIN`, `UNPIN`, `TOGGLE`
- `Event`
  - `ON_HIDE`, `ON_SHOW`, `ON_PIN`, `ON_UNPIN`
- `Gesture`
  - `CLICK`

### Validation

`src/pin.validation.ts` exports one class:

```ts
export class Validate {
  public static visibility = (value: string) => {
    const valid = Object.values(Visibility).includes(value as Visibility);
    if (!valid) throw new Error(`Invalid visibility value: ${value}`);
    return value as Visibility;
  };

  public static status = (value: string) => {
    const valid = Object.values(Status).includes(value as Status);
    if (!valid) throw new Error(`Invalid status value: ${value}`);
    return value as Status;
  };
}
```

Validators source allowed values from metadata and throw errors in the canonical format:

```text
Invalid visibility value: invalid
Invalid status value: invalid
```

### Component Class

`src/pin.ts` exports `class Pin extends Component`.

The component provides:

- static `Tag`
- static `Attributes`
- static `Template`
- `elements.icon`
- `_attributeHandlers`
- `_cache`
- `_initialize`
- `_addEventListeners`
- `_removeEventListeners`
- state getters/setters
- operation arrow functions
- event subscription setters
- `_handleClick`

State mutation order:

```text
Normalize -> Validate -> Guard -> Mutate
```

For `visibility`, `null` and `undefined` normalize to `Visibility.VISIBLE`.

For `status`, no null normalization is allowed; invalid/null values are rejected.

### Template

`src/pin.template.html` realizes the declared composition exactly:

```html
<template id="pin-button">
  <div class="icon">
    <svg class="unpinned" height="24px" width="24px" viewBox="0 0 20 20">
      <path d="Unpinned icon path from Design.pdf"></path>
    </svg>
    <svg class="pinned" height="24px" width="24px" viewBox="0 0 20 20">
      <path d="Pinned icon path from Design.pdf"></path>
    </svg>
  </div>
</template>
```

The actual SVG path data comes from `Design.pdf`.

### Styles

`src/pin.style.css` implements:

- host display and custom properties
- `.icon` base layout
- `svg` transitions
- visibility hidden behavior
- pinned/unpinned visual switching
- hover styles under `@media (hover: hover)`
- dark theme variables under `@media (prefers-color-scheme: dark)`

CSS commits are one selector or one logical selector group per commit.

## Testing Strategy

Tests are split by policy:

- `test/unit/pin.meta.test.ts`
- `test/unit/pin.validation.test.ts`
- `test/unit/pin.test.ts`

All tests use the template BDD helpers:

- `given`
- `and`
- `when`
- `then`
- `metadata`
- `validation`
- `configuration`
- `utility`
- `composition`
- `state`
- `operation`
- `events`
- `gesture`

Coverage must include:

- metadata constants and enum keys
- validation method existence, valid values, invalid values
- configuration static getters
- template utility
- realized composition
- CSS link injection
- cached element reference
- state getter/default/setter/mutation/attribute sync/invalid boundary
- operation existence and behavior
- event setter replacement and payload
- click gesture end-to-end chain

## Workflow And Commit Policy

Behavioral work must happen on feature branches. Main branch receives setup commits and feature boundary commits only.

Feature order:

1. Visibility Control
2. Pin and Unpin
3. Hover Responsiveness
4. Theme Compatibility

Behavioral feature sequence:

```text
COMPOSITION -> STATE -> VALIDATION -> OPERATION -> EVENT -> STYLE -> GESTURE -> DOCUMENTATION -> FEATURE
```

Every behavioral change uses adjacent `FAIL` and `PASS` commit pairs.

Non-behavioral commits use canonical prefixes without `FAIL/PASS`.

Expected authored commit count after the template initial commit is 165-200 commits.

## Verification Gates

Before beginning:

```bash
npm install
npm test
```

After project setup:

```bash
npm test
```

At each feature close:

```bash
npm test
npm run build
npm run document
```

Final verification:

```bash
npm test
npm run build
npm run document
```

Demo verification:

```bash
npm run serve
```

## Non-Goals

- No data contract is needed for this component.
- No runtime theme state is introduced.
- No runtime hover gesture metadata is introduced.
- No ad hoc DOM construction in `Pin`.
- No operation duplicates validation, reflection, or event dispatch logic owned by state setters.
