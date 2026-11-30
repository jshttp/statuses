/*!
 * statuses
 * Copyright(c) 2014 Jonathan Ong
 * Copyright(c) 2016 Douglas Christopher Wilson
 * MIT Licensed
 */

import { messages } from "./messages.js";

/** Status code to message map. */
export const message: Partial<Record<number, string>> = messages;

/** List of known status codes. */
export const codes: readonly number[] = Object.keys(messages).map(Number);

/** Whether a final response status code forbids a body. */
export function isEmpty(code: number): boolean {
  return code === 204 || code === 205 || code === 304;
}

/** Whether a status code indicates a redirect. */
export function isRedirect(code: number): boolean {
  return (
    code === 300 ||
    code === 301 ||
    code === 302 ||
    code === 303 ||
    code === 307 ||
    code === 308
  );
}

/** Whether a status code indicates a gateway or service failure that may warrant a retry. */
export function isRetry(code: number): boolean {
  return code === 502 || code === 503 || code === 504;
}
