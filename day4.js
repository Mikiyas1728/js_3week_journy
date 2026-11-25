// Day 4 - Control Flow Statements
const productName = "Laptop";
let productPrice = 1500;
let availableStock = 2;
let reorderLevel = 2;
let menuChoice = 3;
let discount = 0.1;
// if else statement
if (availableStock === 0) {
  console.log("Out of Stock!!");
} else if (availableStock > 0 && availableStock <= reorderLevel) {
  console.log("Stock is low, please reorder!!");
} else {
  console.log("Stock is available!!");
}
// ternary operator
let availablityStatus =
  availableStock > 0 ? "Stock is available!" : "Out of Stock!";
console.log(availablityStatus);

//discount calculation

if (productPrice >= 2000) {
  discountAmount = productPrice * discount;
  productPrice -= discountAmount;
} else {
  console.log("No discount applicable for this product.");
  console.log("Product Price: " + productPrice);
}

// switch case
switch (menuChoice) {
  case 1:
    console.log(
      "Displaying product details: " + productName,
      "\nPrice: " + productPrice,
      "Available Stock: " + availableStock,
    );
    break;
  case 2:
    console.log(
      "Displaying available stock: " + productName + ": " + availableStock,
    );
    break;
  case 3:
    console.log(
      "Displaying total inventory value: " +
        productName +
        ": " +
        availableStock * productPrice,
    );
    break;
  default:
    console.log("Invalid Menu Choice");
}
