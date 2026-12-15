/**
 * Defines interfaces for request errors.
 */

import type { IncomingMessage } from 'http';

export interface IReqError extends Error {
  err: Error;
  req: IncomingMessage;
}
