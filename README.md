# statuses

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-version-image]][node-version-url]
[![Build Status][ci-image]][ci-url]
[![Test Coverage][codecov-image]][codecov-url]

HTTP status utility.

This module provides a list of status codes and messages sourced from a few different projects:

- The [IANA Status Code Registry](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml)
- The [Node.js project](https://nodejs.org/)
- The [NGINX project](https://www.nginx.com/)
- The [Apache HTTP Server project](https://httpd.apache.org/)

## Installation

```sh
$ npm install statuses
```

## API

```js
import { codes, isEmpty, isRedirect, isRetry, message } from "statuses";
```

### message[code]

The status message for a known numeric HTTP status code, or `undefined` for an unknown code.

```js
message[306]; // => undefined
message[404]; // => "Not Found"
```

### codes

An array containing the built-in numeric HTTP status codes. Prefer `message[code] !== undefined` to check whether a code is in the message table.

```js
codes.includes(306); // => false
codes.includes(404); // => true
```

### isEmpty(code)

Returns `true` for final response status codes that forbid a body (`204`, `205`, and `304`), and `false` otherwise.

```js
isEmpty(200); // => false
isEmpty(204); // => true
isEmpty(304); // => true
```

### isRedirect(code)

Returns `true` for redirect status codes and `false` otherwise.

```js
isRedirect(200); // => false
isRedirect(301); // => true
```

### isRetry(code)

Returns `true` for gateway or service failures that may warrant a retry (`502`, `503`, and `504`), and `false` otherwise.

```js
isRetry(501); // => false
isRetry(503); // => true
```

## Development

We add new status codes and update existing reason phrases in the current major
version. Removing a status code requires a new major version.

## License

[MIT](LICENSE)

[ci-image]: https://img.shields.io/github/actions/workflow/status/jshttp/statuses/ci.yml?branch=master
[ci-url]: https://github.com/jshttp/statuses/actions/workflows/ci.yml
[codecov-image]: https://img.shields.io/codecov/c/gh/jshttp/statuses/master
[codecov-url]: https://codecov.io/gh/jshttp/statuses
[node-version-image]: https://img.shields.io/node/v/statuses
[node-version-url]: https://nodejs.org/en/download
[npm-downloads-image]: https://img.shields.io/npm/dm/statuses
[npm-url]: https://npmjs.org/package/statuses
[npm-version-image]: https://img.shields.io/npm/v/statuses
