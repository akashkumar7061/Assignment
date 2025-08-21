const fs = require('fs');

// Create file
function createFile(filename, content) {
  fs.writeFileSync(filename, content);
  console.log(`File '${filename}' created successfully.`);
}

// Read file
function readFile(filename) {
  if (fs.existsSync(filename)) {
    const data = fs.readFileSync(filename, 'utf8');
    console.log(`Content of '${filename}':\n${data}`);
  } else {
    console.log(`File '${filename}' does not exist.`);
  }
}

// Append file
function appendFile(filename, content) {
  if (fs.existsSync(filename)) {
    fs.appendFileSync(filename, content);
    console.log(`Content appended to '${filename}'.`);
  } else {
    console.log(`File '${filename}' does not exist.`);
  }
}

module.exports = { createFile, readFile, appendFile };
