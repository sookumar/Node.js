const fs = require("fs");

fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) {
    console.log("1.Error reading here", err);
    return;
  }
  console.log(data);

  const modifyFileData = data.toUpperCase();

  fs.writeFile("output.txt", modifyFileData, (err) => {
    if (err) {
      console.log("2.Error reading here", err);
      return;
    }
    console.log("data written to the new file");

    fs.readFile("output.txt", "utf8", (err, data) => {
      if (err) {
        console.log("3.Error reading here", err);
        return;
      }
      console.log(data);
    });
  });
});
