// product details
const productName = "Laptop";
let productPrice = 1500;
let productQuantity = 3;
let discount = 200;
let availableStock = 10;

// Artimetic operations
let totalPriceBeforeDiscount = productPrice * productQuantity;
let totalPriceAfterDiscount = totalPriceBeforeDiscount - discount;
let remainingStock = availableStock - productQuantity;
let averagePricePerUnit = totalPriceAfterDiscount / productQuantity;

// Display product details and calculations
console.log(
  "-------------------------Store sales report-------------------------",
);
console.log("Product Name: " + productName);
console.log("Product Price: " + productPrice);
console.log("Product Quantity: " + productQuantity);
console.log("Available Stock: " + availableStock);
console.log("--------------------------------------------------");
console.log("Total Price Before Discount: " + totalPriceBeforeDiscount);
console.log("Discount: " + discount);
console.log("Total Price After Discount: " + totalPriceAfterDiscount);
console.log("--------------------------------------------------");
console.log("Remaining Stock: " + remainingStock);
console.log("Average Price Per Unit: " + averagePricePerUnit);
console.log("--------------------------------------------------");
// Comparison operations
let isGreaterThan1000 = totalPriceAfterDiscount > 1000;
let isQuantityGreaterThanOrEqual3 = productQuantity >= 3;
let isAvailableEqualTo0 = availableStock === 0;
let isProductPriceEqualTo1500 = productPrice === 1500;
// Display comparison results
console.log(
  "Is Total Price After Discount Greater Than 1000? " + isGreaterThan1000,
);
console.log(
  "Is Quantity Greater Than or Equal to 3? " + isQuantityGreaterThanOrEqual3,
);
console.log("Is Available Stock Equal to 0? " + isAvailableEqualTo0);
console.log("Is Product Price Equal to 1500? " + isProductPriceEqualTo1500);
console.log("--------------------------------------------------");
// Logical operations
let productPriceGreaterThan1000AndQuantityGreaterThanOrEqual2 =
  productPrice > 1000 && productQuantity >= 2;
let productIsExpensiveOrQuantity5 =
  productPrice > 2000 || productQuantity === 5;
let productIsNotAvailable = !isAvailableEqualTo0;
// Display logical operation results
console.log(
  "Is Product Price Greater Than 1000 AND Quantity Greater Than or Equal to 2? " +
    productPriceGreaterThan1000AndQuantityGreaterThanOrEqual2,
);
console.log(
  "Is Product Price Greater Than 2000 OR Quantity Equal to 5? " +
    productIsExpensiveOrQuantity5,
);
console.log("Is Product Not Available? " + productIsNotAvailable);
console.log("--------------------------------------------------");
//Assignment operations
productPrice += 100;
productQuantity -= 1;
productPrice *= 2;
productPrice /= 2;

console.log("Updated Product Price: " + productPrice);
console.log("Updated Product Quantity: " + productQuantity);
