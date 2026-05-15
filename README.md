![License: CC BY-NC-SA 4.0](https://flat.badgen.net/static/license/CC-BY-NC-SA-4.0/green)

# Pin

`@quangphung218/pin` is a `Pin` web component published under the `pin-button` custom element tag.

The canonical component contract is recorded in `specifications/pin.specifications.json`. The current main branch contains the implemented package, metadata, demo, tests, and generated API documentation.

Implemented behavior:

- Visibility control through `visibility`, `hide`, `show`, `onhide`, and `onshow`.
- Pinning control through `status`, `pin`, `unpin`, `toggle`, `onpin`, and `onunpin`.
- Click interaction on the icon surface to toggle the pinned state.
- Hover responsiveness through CSS-only presentation rules.
- Light and dark theme compatibility through CSS media queries.

## Usage

```html
<pin-button></pin-button>
```

```ts
import { Pin, Status, Visibility } from "@quangphung218/pin";

await Pin.Template.load("pin.template.html");
customElements.define(Pin.Tag, Pin);

const pin = document.querySelector("pin-button") as Pin;

pin.onpin = (event) => console.log(event);
pin.onunpin = (event) => console.log(event);

pin.status = Status.PINNED;
pin.visibility = Visibility.HIDDEN;
pin.show();
pin.toggle();
```

## Install

```bash
npm install
```

## Test

```bash
npm test
```

The test command compiles the TypeScript test build, runs the Karma/Jasmine scaffold tests, and writes reports to `coverage/` and `report/`.

## Build

```bash
npm run build
```

The build command compiles the package into `dist/` and copies the component template and stylesheet assets.

## Documentation

```bash
npm run document
```

The documentation command regenerates TypeDoc API documentation in `docs/api/`.

## Demo

```bash
npm run serve
```

The demo registers `Pin`, loads `pin.template.html`, and renders a `pin-button` element.

## License

This software and its documentation are released under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International Public License (CC BY-NC-SA 4.0).
