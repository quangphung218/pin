![License: CC BY-NC-SA 4.0](https://flat.badgen.net/static/license/CC-BY-NC-SA-4.0/green)

# Pin

`@quangphung218/pin` is a `Pin` web component published under the `pin-button` custom element tag.

The canonical component contract is recorded in `specifications/pin.specifications.json`. The current main branch contains the initialized package, metadata, demo, tests, and generated API documentation. Visibility control is implemented through `visibility`, `hide`, `show`, `onhide`, and `onshow`; pinning control is implemented through `status`, `pin`, `unpin`, `toggle`, and click behavior.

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
