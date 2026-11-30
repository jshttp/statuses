import getBody from "raw-body";
import https from "node:https";
import path from "node:path";
import write from "./lib/write.js";

var URL =
  "https://raw.githubusercontent.com/nodejs/node/main/lib/internal/http/server.js";
var HEADERS = {
  "User-Agent":
    "nodejs/" + process.version + " (" + process.platform + ", npm:statuses)",
};

https.get(URL, { headers: HEADERS }, function onResponse(res) {
  getBody(res, true, function (err, body) {
    if (err) throw err;

    var table = /STATUS_CODES\s*=\s*{([^}]+)};/.exec(body);
    if (!table)
      throw new Error("Could not find the Node.js status table at " + URL);

    var codes = {};
    var match;
    var regexp = /([0-9]+): '([^\\']*(?:\\'[^\\']*)*)'/g;

    while ((match = regexp.exec(table[1]))) {
      codes[match[1]] = match[2].replace(/\\'/g, "'");
    }

    write(path.join(import.meta.dirname, "../src/node.json"), codes);
  });
});
