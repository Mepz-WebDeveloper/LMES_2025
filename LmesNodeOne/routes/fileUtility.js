var files = require("fs");
function writeNewFile() {
  files.writeFile(
    "documents/Test.pdf",
    "This Pdf file is created by NODEJS",
    (err, data) => {
      if (err) {
        console.log(err);
      }
    },
  );
}

function readNewFile() {
  files.readFile("documents/Test.pdf", (err, data) => {
    if (err) {
      console.log(err);
    }
    console.log(data.toString());
  });
}

function appendFile() {
  files.appendFile(
    "documents/Test.pdf",
    "Add this at the end of the file",
    (err, data) => {
      if (err) {
        console.log(err);
      }
    },
  );
}

function Delete() {
  files.unlink("documents/Test.pdf", (err, data) => {
    if (err) {
      console.log(err);
    }
  });
}
// appendFile();
// readNewFile();
Delete();
