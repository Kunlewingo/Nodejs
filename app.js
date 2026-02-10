const fs = require('fs');
const path = require('path');

// app.js

/*
  require() vs import:

  - require() is part of CommonJS, which is the default module system in Node.js.
    It works out of the box without any extra configuration.

  - import is part of ES Modules (ESM).
    To use import in Node.js, you must either:
      1) Add "type": "module" to package.json, OR
      2) Use the .mjs file extension.

  - require() loads modules at runtime and can be used anywhere in the file.
  - import statements are hoisted and must be written at the top level of the file.
*/

// Import functions from math.js using require()
const { add, subtract } = require('./math');

// Log results
console.log(add(10, 5));       // Output: 15
console.log(subtract(10, 5));  // Output: 5


// app.js

/*
  CORE MODULES USED:
  - os: provides information about the operating system
  - path: helps work with file and directory paths
*/

const os = require('os');


/* =========================
   OS MODULE
   ========================= */

// Log operating system name
console.log('Operating System:', os.platform());

// Log total memory (in bytes)
console.log('Total Memory:', os.totalmem());

// Log free memory (in bytes)
console.log('Free Memory:', os.freemem());

/* =========================
   PATH MODULE
   ========================= */

// Create a file path to /files/data.txt
const filePath = path.join(__dirname, 'files', 'data.txt');

// Log the file name
console.log('File Name:', path.basename(filePath));

// Log the directory name
console.log('Directory Name:', path.dirname(filePath));

// Log the file extension
console.log('File Extension:', path.extname(filePath));


// app.js

/*
  FILE SYSTEM (fs) MODULE
  - writeFileSync(): writes data to a file synchronously
  - readFileSync(): reads data from a file synchronously
*/



// Write text into data.txt
fs.writeFileSync(
  filePath,
  'This file was created using Node.js File System module.'
);

// Read the content of data.txt
const fileContent = fs.readFileSync(filePath, 'utf8');

// Log the content to the console
console.log(fileContent);
