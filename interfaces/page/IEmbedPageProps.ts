import type { IEmbedConfig } from '@interfaces/config';
import type { IEmbedData } from '@interfaces/data';
import type { IPageProps } from './IPageProps';

export interface IEmbedPageProps extends IPageProps {
  config: IEmbedConfig;
  data: IEmbedData;
}
