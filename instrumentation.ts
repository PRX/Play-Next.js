/* eslint-disable global-require */
import 'temporal-polyfill/global';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await require('pino');
    await require('next-logger');
  }
}

export default register;
