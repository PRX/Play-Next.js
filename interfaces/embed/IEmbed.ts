import type { IEmbedConfig } from '@interfaces/config';
import type { IEmbedData } from '@interfaces/data';

export interface IEmbedProps {
  config: IEmbedConfig;
  data: IEmbedData;

  /**
   * Mode the player will be initialized with.
   */
  mode?: 'default' | 'preview';
}
