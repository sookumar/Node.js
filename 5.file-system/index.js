const fs = require("fs");
const path = require("path");

const datafolder = path.join(__dirname, "data");

if (!fs.existsSync(datafolder)) {
  fs.mkdirSync(datafolder);

  console.log("data folder created");
}

const filePath = path.join(datafolder, "example.txt");
// synchronus way of creating the file

fs.writeFileSync(filePath, "heloo from suraj");

console.log("file created successfully");

// const readContentFile =fs.readFileSync(filePath,'utf-8');
// console.log("File content:",readContentFile);

fs.appendFileSync(filePath, "\nThis is the new line added to that file");

const readContentFile = fs.readFileSync(filePath, "utf-8");
console.log("File content:", readContentFile);

// async way of creating the file

const asyncFilePath = path.join(datafolder, "async-example.text");

fs.writeFile(asyncFilePath, "Hello, Async node js", (err) => {
  if (err) throw err;

  console.log("Asycn file is created successfully");
});

fs.readFile(asyncFilePath, "utf-8", (err, data) => {
  if (err) throw error;
  console.log("Async file content:", data);

  fs.appendFile(asyncFilePath, "\nThis is another", (err) => {
    if (err) throw err;
    console.log("New line added to async");

    fs.readFile(asyncFilePath, "utf-8", (err, updateData) => {
      if (err) throw error;
      console.log("update file content:", updateData);
    });
  });
});
