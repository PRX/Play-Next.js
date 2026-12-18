import type { IListenConfig } from '@interfaces/config';
import type { IListenData } from '@interfaces/data';
import type { IPageProps } from './IPageProps';

export interface IListenPageProps extends IPageProps {
  config: IListenConfig;
  data: IListenData;
}
