import type { IEmbedConfig } from '@interfaces/config';
import type { IPageError } from '@interfaces/error';

export interface IPageProps {
  config: IEmbedConfig;
  error?: IPageError;
}
