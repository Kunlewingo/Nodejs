// server.js

/*
  This server uses the built-in http module.
  Routes are handled manually using req.url.
*/

const http = require('http');
const fs = require('fs');
const path = require('path');

// Create path to data.txt
const dataFilePath = path.join(__dirname, 'files', 'data.txt');

// Create the server
const server = http.createServer((req, res) => {
  // Home route
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to my Node.js Server');
  }

  // About route
  else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('This is the About page');
  }

  // Contact route
  else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Contact us at morrhtech@gmail.com');
  }

  // Data route
  else if (req.url === '/data') {
    try {
      const data = fs.readFileSync(dataFilePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(data);
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error reading data file');
    }
  }

  // Any other route (404)
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Page Not Found');
  }
});

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


// server.js (or events.js)



const EventEmitter = require('events');

// Create an event emitter instance
const eventEmitter = new EventEmitter();

// Create path to data.txt
const filePath = path.join(__dirname, 'files', 'data.txt');

// Listen for the "fileRead" event
eventEmitter.on('fileRead', () => {
  console.log('File has been read successfully');
});

// Read the file
fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err.message);
    return;
  }

  // Emit event when file is successfully read
  eventEmitter.emit('fileRead');

  // Optional: log file content
  console.log(data);
});
