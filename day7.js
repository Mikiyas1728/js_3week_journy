const storeName = "Tech Store";

let productName = "Laptop";
let productPriceText = "1500";
let productPrice = Number(productPriceText);

let availableStock = 5;
let totalUnitsSold = 0;
let totalRevenue = 0;

const salesRequests = [2, 1, 0, -1, 3];

let menuChoice = 1;

let calculateTotalSales = (price, quantity) => {
  let priceNumber = Number(price);
  return priceNumber * quantity;
};

for (let i = 0; i < salesRequests.length; i++) {
  if (salesRequests[i] === 0) {
    continue;
  } else if (salesRequests[i] < 0) {
    break;
  } else if (salesRequests[i] > availableStock) {
    continue;
  } else if (salesRequests[i] <= availableStock) {
    availableStock -= salesRequests[i];
    totalUnitsSold += salesRequests[i];
    totalRevenue += calculateTotalSales(productPrice, salesRequests[i]);
  } else {
    console.log("Error happened..");
  }
}

let getStockStatus = (remainingStock) => {
  let msg;
  if (remainingStock <= 0) {
    msg = "Out of Stock!!";
  } else if (remainingStock <= 2) {
    msg = "Low Stock!!";
  } else {
    msg = "Stock Available..";
  }
  return msg;
};

switch (menuChoice) {
  case 1:
    console.log(
      "=== Displaying sales report ===",
      "\nStore Name: " + storeName,
      "\nProduct Name: " + productName,
      "\nProduct Price: " + productPrice,
      "\nTotal Units sold: " + totalUnitsSold,
      "\nTotal Revenue: " + totalRevenue,
      "\nRemaining Stock: " + availableStock,
      "\nStock Status: " + getStockStatus(availableStock),
    );
    break;
  case 2:
    console.log(
      "=== Displaying inventory information ===",
      "\nStore Name: " + storeName,
      "\nProduct Name: " + productName,
      "\nRemaining Stock: " + availableStock,
      "\nStock Status: " + getStockStatus(availableStock),
    );
    break;
  case 3:
    console.log(
      "=== Displaying total revenue ===",
      "\nStore Name: " + storeName,
      "\nTotal Units sold: " + totalUnitsSold,
      "\nTotal Revenue: " + totalRevenue,
    );
    break;
  default:
    console.log("Invalid menu choice!!...");
}

function displayStoreReport() {
  let reportMessage = "Report generated ....";
  console.log(reportMessage);
}
displayStoreReport();
