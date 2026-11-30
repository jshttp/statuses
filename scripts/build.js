import path from "node:path";
import write from "./lib/write.js";
import apache from "../src/apache.json" with { type: "json" };
import nginx from "../src/nginx.json" with { type: "json" };
import node from "../src/node.json" with { type: "json" };
import iana from "../src/iana.json" with { type: "json" };

// all codes
var codes = {};

// initialize with all IANA codes
addData(codes, iana);

// add the codes from node
addData(codes, node);

// add the codes from nginx
addData(codes, nginx);

// add the codes from apache
addData(codes, apache);

// write the JSON object
write(path.join(import.meta.dirname, "../src/codes.json"), codes);

function addData(db, obj) {
  Object.keys(obj).forEach(function (key) {
    db[key] = db[key] || obj[key];
  });
}
