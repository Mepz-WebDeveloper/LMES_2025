function createProject() {
  return new Promise((resolve, reject) => {
    console.log("Project Created");
    resolve();
  });
}

function readProject() {
  return new Promise((resolve, reject) => {
    console.log("Read Project");
    reject();
  });
}

function sendNotification() {
  console.log("Notification Send");
}

// createProject()
//   .then(() => {
//     return readProject();
//   })
//   .then(() => {
//     return sendNotification();
//   })
//   .catch(() => console.log("error"));

createProject()
  .then(readProject)
  .then(sendNotification)
  .catch(() => console.log("error"));
