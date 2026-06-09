function createProduct(callback) {
  setTimeout(() => {
    console.log("Product Created");
    callback();
  }, 2000);
}

function readProduct(callback) {
  setTimeout(() => {
    console.log("Read Product ...");
    callback();
  }, 1000);
}

function sendNotification() {
  console.log("Notification Send");
}

createProduct(() => {
  readProduct(sendNotification);
});
