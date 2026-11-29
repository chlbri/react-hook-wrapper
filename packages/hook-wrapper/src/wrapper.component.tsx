import type { ReactNode } from 'react';

import type { EmptyHook } from './types';

/**
 * Props accepted by the {@linkcode Wrapper} component.
 *
 * @template | {@linkcode EmptyHook} `T` - The parameterless hook to render.
 *
 * @see -- type {@linkcode EmptyHook}, -- type {@linkcode ReactNode}
 */
export type WrapperComponentProps<T extends EmptyHook = EmptyHook> = {
  /** The parameterless hook whose return value is passed to `children`. */
  hook: T;

  /** Render function receiving the hook return value. */
  children: (data: ReturnType<T>) => ReactNode;
};

/**
 * Component that calls a parameterless hook and renders its return value
 * through the `children` render function.
 *
 * @template | {@linkcode EmptyHook} `T` - The parameterless hook to render.
 *
 * @param props - The component props of type {@linkcode WrapperComponentProps}.
 * @param props.hook - The parameterless hook to render.
 * @param props.children - Render function receiving the hook return value.
 *
 * @returns The rendered React node.
 *
 * @see -- type {@linkcode EmptyHook}, -- type {@linkcode ReactNode}
 *
 * @example
 * ```tsx
 * import { Wrapper } from '@bemedev/hook-wrapper';
 * import { useCounter } from './useCounter';
 *
 * export const Demo = () => (
 *   <Wrapper hook={useCounter}>
 *     {({ count }) => <span>{count}</span>}
 *   </Wrapper>
 * );
 * ```
 */
export const Wrapper = <const T extends EmptyHook>({
  hook,
  children,
}: WrapperComponentProps<T>) => children(hook());
