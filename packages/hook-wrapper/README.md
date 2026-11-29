# @bemedev/hook-wrapper

A lightweight utility to wrap React hooks and render them in a dedicated wrapper
component. This isolates hook-driven updates, preventing unnecessary parent component
rerenders and optimizing React application performance.

<br/>

## Why use @bemedev/hook-wrapper?

In standard React development, calling a hook inside a parent component causes the
entire parent component (and all its children) to rerender whenever the hook's state
changes.

By wrapping a custom hook with `wrap` or `useHook`, you create a wrapper component
that:

1. Calls the hook internally.
2. Accepts hook arguments as props.
3. Exposes a `children` render function to display the UI, localizing hook rerenders
   to the render callback rather than triggering a parent-level update.

<br/>

See how it works [here](https://hook-wrapper--bemedev.vercel.app)

<br/>

## Installation

```bash
pnpm add @bemedev/hook-wrapper
# or
npm install @bemedev/hook-wrapper
# or
yarn add @bemedev/hook-wrapper
```

`react` is a peer dependency and is not bundled: your application must provide it.

<br/>

## Usage Example

### 1. Define a Custom Hook

```typescript
import { useState } from 'react';

export const useCounter = ({ step = 1 }: { step?: number } = {}) => {
  const [count, setCount] = useState(0);
  return { count, inc: () => setCount(c => c + step) };
};
```

### 2. Wrap the Hook and Render It

```tsx
import { wrap } from '@bemedev/hook-wrapper';
import { useCounter } from './useCounter';

// Wrap the hook to get a wrapper component
const CounterWrapper = wrap(useCounter);

export const Demo = () => {
  // The parent component (Demo) will render only ONCE.
  // Clicking the increment button will only rerender the children inside the CounterWrapper.
  return (
    <div>
      <h3>Parent Component (No Rerenders on Hook Change)</h3>

      <CounterWrapper step={5}>
        {({ count, inc }) => (
          <div>
            <p>Count: {count}</p>
            <button onClick={inc}>Increment by 5</button>
          </div>
        )}
      </CounterWrapper>
    </div>
  );
};
```

<br/>

## API Reference

### `wrap(hook)` / `useHook(hook)`

Wraps a custom hook and returns a component that renders it (`useHook` is an alias of
`wrap`).

#### Parameters

- `hook`: The React hook function to wrap.

#### Returns

A React component that accepts:

- Props matching the arguments of the wrapped hook.
- A `children` render function that receives the hook's return value and returns a
  React element.

### `Wrapper`

Component that calls a parameterless hook and renders its return value through the
`children` render function. Use it directly instead of calling `wrap` when the hook
takes no argument.

```tsx
import { Wrapper } from '@bemedev/hook-wrapper';
import { useCounter } from './useCounter';

export const Demo = () => (
  <Wrapper hook={useCounter}>{({ count }) => <span>{count}</span>}</Wrapper>
);
```

`Wrapper` and its `WrapperComponentProps` type are exported from the root and from
the `@bemedev/hook-wrapper/component` subpath.

### Types

The shared types (`Hook`, `EmptyHook`, `WrapperProps`, `EmptyObject`) are exported
from the `@bemedev/hook-wrapper/types` subpath.

```typescript
import type { Hook, WrapperProps } from '@bemedev/hook-wrapper/types';
```

### `wrap.noParams(hook, render)`

Helper for wrapping hooks that accept no parameters. Returns a component function
directly without requiring props at render time.

#### Parameters

- `hook`: The parameterless React hook function to wrap.
- `render`: A function receiving the hook's return value and returning a React
  element.

#### Returns

A parameterless React component function `() => ReactNode`.

<br/>

## License

MIT

<br/>

## Changelog

Read [CHANGELOG.md](CHANGELOG.md) for more details about the changes.

<br/>

## Author

chlbri (bri_lvi@icloud.com)

[My GitHub](https://github.com/chlbri?tab=repositories)
