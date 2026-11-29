## CHANGELOG

<details>
<summary>

## **[1.2.0] - 29/11/2026** => _21:04_

</summary>

- Add `react` as a peer dependency so consumers explicitly install a compatible React
  version
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[1.1.0] - 29/11/2026** => _20:51_

</summary>

- **Breaking**: rename the wrapped component render prop from `render` to `children`
- **Breaking**: export the shared types only from the `./types` subpath
- Add `Wrapper` component and `WrapperComponentProps` type, exported from the root
  and the `./component` subpath
- Add `./types` and `./component` export subpaths
- Add JSDoc documentation for all exported types, the `wrap` helper and the `Wrapper`
  component
- Migrate the build to `vite-plus` with a single `vite.config.ts`
- Move the tests to the dedicated `packages/__tests__/project1` workspace project
- Update devDependencies and switch them to the workspace catalog
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.4.0] - 02/08/2026** => _03:15_

</summary>

- Add `wrap.noParams` implementation and overload for zero-parameter hooks
- Add `EmptyHook` type definition
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.3.0] - 24/07/2026** => _15:08_

</summary>

- Add homepage URL and Node engine requirement (`>=24`)
- Remove `@bemedev/shared-vitest` devDependency
- Update devDependencies: `@bemedev/dev-utils` to `^1.1.0`, `typescript` to `^7.0.2`,
  `rolldown` to `^1.2.0`, `react` and `react-dom` to `^19.2.8`,
  `@vitejs/plugin-react` to `^6.0.4`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.2.0] - 07/07/2026** => _16:20_

</summary>

- Add `useHook` alias for the `wrap` function
- Update `README.md` to document the new `useHook` alias
- Refactor and group tests under `#01 => wrap` and `#02 => useHook`
- Format `tsconfig.json` and `vitest.config.ts`
- Update `rolldown` to `1.1.4` and `vitest` to `4.1.10`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.1.1] - 29/06/2026** => _16:28_

</summary>

- Add `wrap` function to allow rendering hooks inside React components without
  recreating them
- Add TypeScript type definitions including `Hook` and `WrapperProps`
- Add unit tests verifying rerendering and behavior
- Add Rolldown bundler configuration to output CJS and ESM formats
- <u>Test coverage **_100%_**</u>

</details>

<br/>

## Auteur

chlbri (bri_lvi@icloud.com)

[My github](https://github.com/chlbri?tab=repositories)

[<svg width="98" height="96" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" fill="#24292f"/></svg>](https://github.com/chlbri?tab=repositories)

<br/>

## Liens

- [Documentation](https://github.com/chlbri/new-package)
