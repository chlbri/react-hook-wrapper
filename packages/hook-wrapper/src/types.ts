import type { ReactNode } from 'react';

/**
 * Type alias representing an empty object.
 *
 * Used when a wrapped hook does not accept any argument, so the component
 * returned by {@linkcode wrap} only exposes its `children` render function.
 */
// oxlint-disable-next-line typescript/no-empty-object-type
export type EmptyObject = {};

/**
 * Function type for a hook that accepts a parameter object.
 *
 * @template | {@linkcode object} `P` - The parameter object accepted by the
 *   hook.
 * @template R - The value returned by the hook.
 *
 * @see -- type {@linkcode EmptyHook}
 */
export type Hook<P extends object = object, R = any> = (arg: P) => R;

/**
 * Function type for a hook that accepts no parameter.
 *
 * @template R - The value returned by the hook.
 *
 * @see -- type {@linkcode Hook}
 */
export type EmptyHook<R = any> = () => R;

/**
 * Props accepted by the component returned by {@linkcode wrap}.
 *
 * Merges the arguments of the wrapped hook with a `children` render function
 * that receives the hook return value.
 *
 * @template | {@linkcode Hook} `T` - The wrapped hook type.
 * @template HookArgs - The hook argument type, defaults to the first
 *   parameter of `T`.
 * @template HookReturn - The hook return type, defaults to the return type of
 *   `T`.
 *
 * @see -- type {@linkcode EmptyObject}, -- type {@linkcode ReactNode}
 */
export type _WrapperProps<
  T extends Hook,
  HookArgs = Parameters<T>[0],
  HookReturn = ReturnType<T>,
> = (HookArgs extends undefined ? EmptyObject : HookArgs) & {
  /** Render function receiving the hook return value. */
  children: (data: HookReturn) => ReactNode;
};

/**
 * Public alias of type {@linkcode _WrapperProps}, exposing the props of a
 * wrapped hook.
 *
 * @template | {@linkcode Hook} `T` - The wrapped hook type.
 */
export type WrapperProps<T extends Hook> = _WrapperProps<T>;
