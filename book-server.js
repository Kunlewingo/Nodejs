/**
 * Mini Book Library API Server
 * Uses ONLY Node.js built-in http module
 */

const http = require("http");

// ---------------- SAMPLE DATA ----------------
// Hardcoded list of books
const books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", year: 1988 },
  { id: 2, title: "1984", author: "George Orwell", year: 1949 },
  { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
  { id: 4, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
  { id: 5, title: "Things Fall Apart", author: "Chinua Achebe", year: 1958 }
];

// ---------------- SERVER SETUP ----------------
const server = http.createServer((req, res) => {
  // Only handle GET requests
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "text/plain");
    res.end("Method Not Allowed");
    return;
  }

  const url = req.url;

  // ---------------- ROUTING LOGIC ----------------

  // Root route
  if (url === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Welcome to the Mini Book Library API");

  // About route
  } else if (url === "/about") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
    res.end(`
      <html>
        <head><title>About</title></head>
        <body>
          <h1>Mini Book Library</h1>
          <p>This is a simple read-only book API built with Node.js http module.</p>
        </body>
      </html>
    `);

  // JSON list of books
  } else if (url === "/books") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(books));

  // HTML list of books
  } else if (url === "/books/html") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");

    const bookRows = books
      .map(
        book => `
          <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.year}</td>
          </tr>
        `
      )
      .join("");

    res.end(`
      <html>
        <head>
          <title>Book List</title>
          <style>
            table { border-collapse: collapse; width: 60%; }
            th, td { border: 1px solid black; padding: 8px; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h1>Book Library</h1>
          <table>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
            </tr>
            ${bookRows}
          </table>
        </body>
      </html>
    `);

  // Bonus route: /books/:id
  } else if (url.startsWith("/books/")) {
    const id = parseInt(url.split("/")[2]);
    const book = books.find(b => b.id === id);

    if (book) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(book));
    } else {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain");
      res.end("Book not found");
    }

  // Unknown routes
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("404 - Route Not Found");
  }
});

// ---------------- START SERVER ----------------
server.listen(3000, () => {
  console.log("Book Library Server running on http://localhost:3000");
});
