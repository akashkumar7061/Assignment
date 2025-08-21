const fs = require('fs');

const file1 = 'file1.txt';
const file2 = 'file2.txt';
const merged = 'merged.txt';

if (fs.existsSync(file1) && fs.existsSync(file2)) {
  const data1 = fs.readFileSync(file1, 'utf8');
  const data2 = fs.readFileSync(file2, 'utf8');
  
  fs.writeFileSync(merged, data1 + '\n' + data2);
  console.log(`Files merged into '${merged}' successfully.`);
} else {
  console.log("One or both files do not exist.");
}
