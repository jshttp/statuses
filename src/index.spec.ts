import { STATUS_CODES } from "node:http";
import { assert, describe, it } from "vitest";
import { codes, isEmpty, isRedirect, isRetry, message } from "./index.js";

describe("codes", function () {
  it("contains the numeric keys of message", function () {
    assert.isArray(codes);
    assert.deepEqual(codes, Object.keys(message).map(Number));
  });

  it("is unfrozen", function () {
    assert.isFalse(Object.isFrozen(codes));
  });

  it("includes the status codes recognized by Node.js", function () {
    for (const code of Object.keys(STATUS_CODES)) {
      assert.isTrue(codes.includes(Number(code)), "contains " + code);
    }
  });

  it.each([0, 299, 306, 310, 1000])("excludes %i", function (code) {
    assert.isFalse(codes.includes(code));
  });
});

describe("message", function () {
  it("allows status messages to be changed", function () {
    const original = message[404];
    try {
      message[404] = "Custom Not Found";
      assert.strictEqual(message[404], "Custom Not Found");
    } finally {
      message[404] = original;
    }
  });

  it.each([
    [200, "OK"],
    [404, "Not Found"],
    [500, "Internal Server Error"],
  ])("maps %i to %s", function (code, phrase) {
    assert.strictEqual(message[code], phrase);
  });

  it.each([0, 299, 306, 310, 1000])(
    "returns undefined for %i",
    function (code) {
      assert.isUndefined(message[code]);
    },
  );
});

describe("isEmpty", function () {
  it.each([204, 205, 304])("returns true for %i", function (code) {
    assert.isTrue(isEmpty(code));
  });

  it("returns false for 200", function () {
    assert.isFalse(isEmpty(200));
  });
});

describe("isRedirect", function () {
  it.each([300, 301, 302, 303, 307, 308])(
    "returns true for %i",
    function (code) {
      assert.isTrue(isRedirect(code));
    },
  );

  it.each([200, 304, 305, 306])("returns false for %i", function (code) {
    assert.isFalse(isRedirect(code));
  });
});

describe("isRetry", function () {
  it.each([502, 503, 504])("returns true for %i", function (code) {
    assert.isTrue(isRetry(code));
  });

  it("returns false for 501", function () {
    assert.isFalse(isRetry(501));
  });
});
