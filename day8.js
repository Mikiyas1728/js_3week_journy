//a program that processes a customer's shopping cart and generates a receipt
const storeName = "Tech Store";
const customerName = "Alex";

const productNames = ["Keyboard", "Mouse", "Headphones"];

const productPrices = ["500", "300", "800"];

const requestedQuantities = [1, 1, 0];

let availableStocks = [5, 2, 3];

let subtotal = 0;
let totalUnits = 0;
let rejectedItems = 0;
let lineTotal = 0;
let discountAmount;
let finalPrice;
const paymentMethod = "card";

function calculateLineTotal(price, quantity) {
  return price * quantity;
}
let calculateDiscount = (subtotal) => {
  let discount = 0.1;
  if (subtotal >= 2000) {
    return subtotal * discount;
  }
  return 0;
};

discountAmount = calculateDiscount(subtotal);
finalPrice = subtotal - discountAmount;

function displayReceipt() {
  console.log("\n====== " + storeName + " ======");
  console.log("\nStore Name: " + storeName);
  console.log("Customer Name: " + customerName);
  console.log();
  for (let i = 0; i < productNames.length; i++) {
    console.log("Product Name: " + productNames[i]);
    console.log("Price: " + productPrices[i]);
    console.log("Quantity: " + requestedQuantities[i]);
    console.log("Line Total: " + lineTotal);
  }
  console.log("\nSub Total: " + subtotal);
  console.log("Discount: " + discountAmount);
  console.log("Final Price: " + finalPrice);
  console.log("Total Units Sold: " + totalUnits);
  console.log("Rejected Items: " + rejectedItems);
  console.log("Payment Method: " + paymentMethod);
}

for (let i = 0; i < productPrices.length; i++) {
  productPrices[i] = Number(productPrices[i]);
  if (requestedQuantities[i] === 0) {
    continue;
  } else if (requestedQuantities[i] > availableStocks[i]) {
    console.log(productNames[i] + ": Rejected - out of stock");
    rejectedItems += 1;
  } else {
    lineTotal = calculateLineTotal(productPrices[i], requestedQuantities[i]);
    subtotal += lineTotal;
    totalUnits += requestedQuantities[i];
    availableStocks[i] -= requestedQuantities[i];
  }
}

switch (paymentMethod) {
  case "cash":
    console.log("Cash payment Selected.");
    break;
  case "card":
    console.log("Card payment selected.");
    break;
  case "mobile":
    console.log("mobile payment selected.");
    break;
  default:
    console.log("Invalid payment method!!");
    break;
}
calculateDiscount(subtotal);
displayReceipt();
