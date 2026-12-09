# Nenkan UI

This project contains React components that use the styles from [Nenkan CSS](https://github.com/nenkan/css).

You can use it as building blocks for a user interface.

## Installation

The components render Nenkan CSS class names, so install the stylesheet too:

```sh
npm install @nenkan/ui @nenkan/css
```

```js
import '@nenkan/css/dist/index.css';
import { Button } from '@nenkan/ui';
```

Both packages are on [npmjs.com](https://www.npmjs.com/package/@nenkan/ui) and [GitHub Packages](https://github.com/nenkan/ui/pkgs/npm/ui). To install from GitHub Packages instead, add `@nenkan:registry=https://npm.pkg.github.com` to your project's `.npmrc` (it needs a GitHub token with `read:packages`).

## Notable layout props

- `Container` supports `variant="fixed" | "fluid"`.
- `Header` supports `containerVariant="fixed" | "fluid"` and `innerClassName`.

See every component in the Storybook: https://nenkan.github.io/ui/ (published from `storybook/` when the "Deploy Storybook to GitHub Pages" workflow is run by hand: `gh workflow run pages.yml -R nenkan/ui`. It doesn't run on push, to save GitHub Actions minutes).

## Contributing

Contributions to this project are welcome.

If you want to help, find an issue that has nobody assigned. Then comment on that issue saying you want to help out. Keep in mind issues are assigned on a first-come first-serve basis. If someone else comments before you, they will be prioritized to do the issue.

This is important: please only start working on an issue after having been assigned to it. That way we can ensure no more than one person is working on the same issue at the same time. 

You will need to fork the repository, create a feature branch, then propose changes via a pull request.

We ask that you test the code in your local environment to make sure it actually works. We encourage you take the time to understand the codebase. If not sure about it, just ask and someone will gladly help you.

## Development

You need to have [Node.js](https://nodejs.org/) and NPM installed.

Then, open a terminal window and run the following commands.

First ensure you are inside the `storybook/` directory:

```
cd storybook
```

Install the dependencies:

```
npm install
```

Run the storybook:

```
npm run storybook
```

That should open the storybook website where you can see things change as you go about your coding.

## Production

Pushes to the default branch automatically trigger an action to build and deploy the storybook to the production website.

## Building

Run the following to build:

```
npm run build
```

It will create the directory `dist` with the transpiled and copied files.

To facilitate development, use the following to have your code changes automatically rebuilt:

```
npm run build:watch
```

## Publication

Only the directory `dist` is published. Each command builds it first:

```
npm run release       # GitHub Packages (the .npmrc in this repo points @nenkan there)
npm run release:npm   # npmjs.com, as a public package
```

`release:npm` needs `npm login --registry=https://registry.npmjs.org` once, as a maintainer of the `@nenkan` scope on npmjs.com (`nbkhope`), and asks for 2FA approval in the browser.

## NPM Linking

You can make changes to this library while consuming it from a broader project.

Build this library, then change to the `dist` directory and run `npm link`.

Then, in the directory of the project that consumes this library, run `npm link @nenkan/ui`.
