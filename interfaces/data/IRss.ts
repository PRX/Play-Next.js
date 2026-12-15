/**
 * Define RSS interface and types.
 */

import type Parser from 'rss-parser';
import type { IRssItem } from './IRssItem';
import type { IRssPodcast } from './IRssPodcast';

export interface IRss extends Parser.Output<IRssItem> {
  /**
   * Copyright string.
   */
  copyright?: string;

  /**
   * Podcast namespace object.
   */
  podcast?: IRssPodcast;
}
