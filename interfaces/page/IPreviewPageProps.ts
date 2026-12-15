import type { IEmbedConfig } from '@interfaces/config';
import type { IRss } from '@interfaces/data';
import type { IPageProps } from './IPageProps';

export interface IPreviewPageProps extends IPageProps {
  config: IEmbedConfig;
  rssData: IRss;
}
