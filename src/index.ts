/*!
 * statuses
 * Copyright(c) 2014 Jonathan Ong
 * Copyright(c) 2016 Douglas Christopher Wilson
 * MIT Licensed
 */

import messages from "./codes.json" with { type: "json" };

/**
 * Look up a status message by numeric code or a status code by message.
 * Message lookups are case-insensitive.
 */
export function status(code: number | `${number}`): string;
export function status(code: number | string): number | string;
export function status(code: number | string): number | string {
  if (typeof code === "number") {
    return getStatusMessage(code);
  }

  if (typeof code !== "string") {
    throw new TypeError("code must be a number or string");
  }

  const numericCode = Number.parseInt(code, 10);
  if (!Number.isNaN(numericCode)) {
    return getStatusMessage(numericCode);
  }

  const message = code.toLowerCase();
  if (!Object.hasOwn(status.code, message)) {
    throw new Error(`invalid status message: "${code}"`);
  }

  return status.code[message]!;
}

function getStatusMessage(code: number): string {
  if (!Object.hasOwn(status.message, code)) {
    throw new Error(`invalid status code: ${code}`);
  }

  return status.message[code]!;
}

/** Status code to message map. */
status.message = messages as Partial<Record<number, string>>;

/** Lower-case status message to code map. */
status.code = Object.fromEntries(
  Object.entries(messages).map(([code, message]) => [
    message.toLowerCase(),
    Number(code),
  ]),
) as Partial<Record<string, number>>;

/** List of known status codes. */
status.codes = Object.keys(messages).map(Number);

/** Status codes for redirects. */
status.redirect = {
  300: true,
  301: true,
  302: true,
  303: true,
  305: true,
  307: true,
  308: true,
} as Partial<Record<number, boolean>>;

/** Status codes for empty bodies. */
status.empty = {
  204: true,
  205: true,
  304: true,
} as Partial<Record<number, boolean>>;

/** Status codes for retriable requests. */
status.retry = {
  502: true,
  503: true,
  504: true,
} as Partial<Record<number, boolean>>;

export default status;
