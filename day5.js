const dailySales = [1200, 800, -1, 900];

let totalSales = 0;
let salesCount = 0;
let availableStock = 3;
// Loop through dailySales and add the total sales and sales count
for (let i = 0; i < dailySales.length; i++) {
  if (dailySales[i] == 0) {
    continue;
  } else if (dailySales[i] < 0) {
    break;
  } else {
    totalSales += dailySales[i];
    salesCount += 1;
  }
}
let averageSales = totalSales / salesCount;

console.log("Total Sale: " + totalSales);
console.log("Number of Sale: " + salesCount);
console.log("Average Sale: " + averageSales);
console.log();

//Loop through available stock untill 0
while (availableStock >= 0) {
  if (availableStock > 0) {
    console.log("Remaining Stock: " + availableStock);
    availableStock -= 1;
  } else {
    console.log("Stock Finished!! , Remaining Stock: " + availableStock);
    availableStock -= 1;
  }
}
//Simple menu 
menuChoice = 0;
do {
    console.log("\n==== Store Menu ====");
    console.log(" 1. View Sales Report");
    console.log(" 2. View Available Stock")
    console.log(" 0. Exit!!")
}while(menuChoice != 0)

const productName = "Laptop";
const productPrice = 1500;

const stockLevels = [5, 10, 3, 8, 0];
let inventoryValue = [];

//loop through stockLevels to calculate inventory value for each
for(let i = 0 ; i < stockLevels.length; i++){
    inventoryValue[i] = productPrice * stockLevels[i];
}
console.log("\nInventory Values: "+inventoryValue)