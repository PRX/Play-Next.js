/**
 * @file scriptRemove.ts
 * Remove script tags.
 */

import type { DOMNode } from 'html-react-parser';

const scriptRemove = (node: DOMNode) => {
  if (node.type === 'tag' && node.name === 'script') {
    // biome-ignore lint/complexity/noUselessFragments: Replace function must return an element to remove the node.
    return <></>;
  }

  return undefined;
};

export default scriptRemove;
