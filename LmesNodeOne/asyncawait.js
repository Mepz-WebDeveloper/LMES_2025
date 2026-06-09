async function createProduct() {
  setTimeout(() => {
    console.log("Product Created");
  }, 2000);
}

async function readProduct() {
  setTimeout(() => {
    console.log("Read Product ....");
  }, 3000);
}

async function parentFunction() {
  await createProduct();
  await readProduct();
}

parentFunction();
