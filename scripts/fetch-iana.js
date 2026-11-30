import https from "node:https";
import { parse } from "csv-parse";
import path from "node:path";
import toArray from "stream-to-array";
import write from "./lib/write.js";

var URL =
  "https://www.iana.org/assignments/http-status-codes/http-status-codes-1.csv";
var HEADERS = {
  "User-Agent":
    "nodejs/" + process.version + " (" + process.platform + ", npm:statuses)",
};

https.get(URL, { headers: HEADERS }, function onResponse(res) {
  toArray(res.pipe(parse()), function (err, rows) {
    if (err) throw err;

    var codes = {};
    var headers = rows.shift().map(normalizeHeader);
    var reduceRows = generateRowMapper(headers);

    rows.forEach(function (row) {
      var obj = row.reduce(reduceRows, {});

      // Let other sources supply reason phrases for codes IANA marks unused.
      if (obj.description === "Unassigned" || obj.description === "(Unused)") {
        return;
      }

      // Registration notes are metadata rather than part of the reason phrase.
      codes[obj.value] = obj.description.replace(
        / \((?:TEMPORARY - [^)]*|OBSOLETED)\)$/,
        "",
      );
    });

    write(path.join(import.meta.dirname, "../src/iana.json"), codes);
  });
});

function generateRowMapper(headers) {
  return function reduceRows(obj, val, index) {
    if (val !== "") {
      obj[headers[index]] = val;
    }

    return obj;
  };
}

function normalizeHeader(val) {
  return (
    val.slice(0, 1).toLowerCase() +
    val.slice(1).replace(/ (.)/, function (s, c) {
      return c.toUpperCase();
    })
  );
}
