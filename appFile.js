const { createFile, readFile, appendFile } = require('./fileManager');

// Step 1: Create file
createFile('notes.txt', 'This is my first note.');

// Step 2: Read file
readFile('notes.txt');

// Step 3: Append content
appendFile('notes.txt', ' - This is an appended note.');

// Step 4: Read updated file
readFile('notes.txt');
