#!usr/bin/env node

import http from "node:http";
import fs from "node:fs";
import test from "node:test";
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-type": "application/json" });
//   res.end(
//     JSON.stringify({
//       data: "Hello World!",
//     }),
//   );
// });

// server.listen(8000);

const server = http.createServer();

// fs.readFile("./test.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log(data);
// });

let testData;

try {
  testData = fs.readFileSync("./test.txt", "utf-8");
} catch (error) {
  console.error(error);
}

const content = "blablablablablaes";

fs.writeFile("./test.txt", content, (err) => {
  if (err) {
    console.error(err);
    return;
  }
});

let myURL = new globalThis.URL("/foo#bar", "https://example.org/");
myURL.hash = "dada";
console.log(myURL.hash);

server.on("request", (request, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      data: "Helloa World!",
      test: testData,
      myURL,
    }),
  );
});

server.listen(8000);
