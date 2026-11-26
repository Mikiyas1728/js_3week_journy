//Supplier Restocking & Purchase Order
const storeName = "Tech Store";

const productNames = ["Keyboard", "Mouse", "Monitor"];

const productPrices = [1200, 500, 6500];

let availableStock = [5, 10, 3];

const reorderLevels = [5, 10, 3];

const targetStock = [10, 20, 6];

let totalPurchaseCost = 0;
let productsToRestock = 0;

const purchaseBudget = 30000;
let reportType = "full";

function isLowStock(currentStock, reorderLevel) {
  if (currentStock <= reorderLevel) {
    return true;
  } else {
    return false;
  }
}

function calculateRestockQuantity(currentStock, targetStock) {
  return targetStock - currentStock;
}

const calculatePurchaseCost = (price, restockQuantity) => {
  return price * restockQuantity;
};

function calculateSupplierDiscount(totalCost) {
  if (totalCost >= 30000) {
    const supplierDiscountRate = 0.05;
    let discountAmount = totalCost * supplierDiscountRate;
    let finalPurchaseCost = totalCost - discountAmount;
    return finalPurchaseCost;
  } else {
    return totalCost;
  }
}

function displayPurchaseOrder() {
  let orderMsg = storeName + " Restock Report";
  for (let i = 0; i < productNames.length; i++) {
    if (!isLowStock(availableStock[i], reorderLevels[i])) {
      continue;
    }
    let restockQuantity = calculateRestockQuantity(
      availableStock[i],
      targetStock[i],
    );
    let purchaseCost = calculatePurchaseCost(productPrices[i], restockQuantity);
    totalPurchaseCost += purchaseCost;
    productsToRestock++;
    console.log(orderMsg);
    console.log("\nProduct name: " + productNames[i]);
    console.log("Current stock: " + availableStock[i]);
    console.log("Required quantity: " + restockQuantity);
    console.log("Purchase cost: " + purchaseCost);
  }
  let budgetStatus =
    totalPurchaseCost <= purchaseBudget
      ? "Within Budget.."
      : "Budget Exceeded!!";
  console.log("\n===== Purchase Summary =====");
  console.log("\nProducts to restock: " + productsToRestock);
  console.log("Purchase budget: " + purchaseBudget);
  console.log("Total Purchase cost: " + totalPurchaseCost);
  console.log("\nBudget status: " + budgetStatus);
  if (totalPurchaseCost >= 30000) {
    const finalPurchaseCost = calculateSupplierDiscount(totalPurchaseCost);
    let newBudgetStatus =
      finalPurchaseCost <= purchaseBudget
        ? "Within Budget.."
        : "Budget Exceeded!!";
    console.log("\nCost after supplier discount: " + finalPurchaseCost);
    console.log("\nBudget status: " + newBudgetStatus);
  }
  return orderMsg;
}

switch (reportType) {
  case "full":
    displayPurchaseOrder();
    break;
  case "orders":
    console.log("\nproducts that need restocking");
    for (let i = 0; i < productNames.length; i++) {
      if (isLowStock(availableStock[i], reorderLevels[i])) {
        console.log("Product name: " + productNames[i]);
        console.log("Current stock: " + availableStock[i]);
      }
    }
    break;
  case "budget":
    console.log("\nTotal purchase cost: " + totalPurchaseCost);
    console.log("Purchase budget: " + purchaseBudget);
    break;
  default:
    console.log("Invalid Report type!!");
    break;
}
