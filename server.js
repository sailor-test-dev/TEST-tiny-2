import http from "node:http";

http.createServer((req, res) => res.end("Hello from TEST tiny 2")).listen(process.env.PORT || 3000);
