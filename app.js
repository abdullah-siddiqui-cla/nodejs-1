import http from "http";
import fs from "fs"
import querystring from "querystring";

const tasks = [];

const server = http.createServer((req, res) => {
  if (req.url === "/views/index.html" && req.method === 'POST') {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      console.log("Received: ", body);
      const data = querystring.parse(body);

      tasks.push(data.task);

      console.log(tasks);

      fs.readFile("./views/index.html", 'utf8', (err, html) => {
        res.writeHead(200, { "content-type": "text/html" })

        res.write(html);
        res.end();
      });
    })
  } else if (req.url === "/index.html" && req.method === "GET") {
    fs.readFile("./views/index.html", 'utf8', (err, html) => {
      res.writeHead(200, { "content-type": "text/html" })

      res.write(html);
      res.end();
    });
  } else if (req.url === "/second.html" && req.method === "GET") {
    fs.readFile("./views/second.html", 'utf8', (err, html) => {
      res.writeHead(200, { "content-type": "text/html" })

      res.write(html);
      res.end();
    });
  } else if (req.url === "/third.html" && req.method === "GET") {
    fs.readFile("./views/third.html", 'utf8', (err, html) => {
      res.writeHead(200, { "content-type": "text/html" })

      res.write(html);
      res.end();
    });
  } else {
    // Return 404 to the client
    fs.readFile("./views/404.html", 'utf8', (err, html) => {
      res.writeHead(404, { "content-type": "text/html" })

      res.write(html);
      res.end();
    })
  }
});

server.listen(6005, () => {
  console.log("Server running on http://localhost:6005");
})
