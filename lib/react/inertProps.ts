/**
 * @file inertProps.ts
 * Props to spread onto an element to make it inert.
 *
 * React 18 does not recognize the `inert` attribute, so it must be passed an
 * empty string to be rendered (a boolean `true` is dropped). `@types/react`
 * types it as a boolean to match React 19, hence the cast.
 *
 * TODO: When upgrading to React 19, change this to `{ inert: true }`. React 19
 * treats an empty string as false and will NOT render the attribute.
 */

export const inertProps = { inert: '' } as unknown as { inert: boolean };

export default inertProps;
