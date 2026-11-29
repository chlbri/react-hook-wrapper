import { createElement, type ReactNode } from 'react';

import type { EmptyHook, Hook, WrapperProps } from './types';
import { Wrapper } from './wrapper.component';

/**
 * Type of the {@linkcode wrap} helper.
 *
 * The call signature wraps a hook into a component, while the `noParams`
 * property wraps a parameterless hook into a ready-to-render component.
 *
 * @see -- type {@linkcode WrapperProps}, -- type {@linkcode Hook},
 * -- type {@linkcode EmptyHook}
 */
export type Wrapper_F = {
  <const T extends Hook>(hook: T): (props: WrapperProps<T>) => ReactNode;
  noParams: <const T extends EmptyHook>(
    hook: T,
    render: (data: ReturnType<T>) => ReactNode,
  ) => () => ReactNode;
};

/**
 * Wraps a React hook into a component that calls the hook and renders its
 * return value through the `children` render function.
 *
 * The wrapped hook arguments are accepted as props, so hook state updates only
 * rerender the render function instead of the parent component.
 *
 * @param hook - The hook to wrap.
 *
 * @returns A component accepting the hook arguments plus `children`.
 *
 * @see -- type {@linkcode Wrapper_F}
 *
 * @example
 * ```tsx
 * import { wrap } from '@bemedev/hook-wrapper';
 * import { useCounter } from './useCounter';
 *
 * const CounterWrapper = wrap(useCounter);
 *
 * export const Demo = () => (
 *   <CounterWrapper step={5}>
 *     {({ count, inc }) => (
 *       <button onClick={inc}>{count}</button>
 *     )}
 *   </CounterWrapper>
 * );
 * ```
 */
export const wrap: Wrapper_F = hook => {
  return props => {
    const { children: render, ...hookConfig } = props;
    const hookData = hook(hookConfig);
    return render(hookData);
  };
};

/**
 * Wraps a parameterless hook into a ready-to-render component.
 *
 * @param hook - The parameterless hook to wrap.
 * @param render - Render function receiving the hook return value.
 *
 * @returns A parameterless component rendering the hook output.
 *
 * @see -- type {@linkcode Wrapper_F}
 */
wrap.noParams = (hook, children) => {
  return () => {
    return createElement(Wrapper, { hook, children });
  };
};

/**
 * Alias of {@linkcode wrap}.
 *
 * @see -- type {@linkcode Wrapper_F}
 */
export const useHook = wrap;
