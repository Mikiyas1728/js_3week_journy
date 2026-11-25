const storeName = "Tech Store";
const productName = "Wireless Mouse";

const productPriceText = "800";
const productPrice = Number(productPriceText);

const purchasedUnits = 4;

const returnQuantities = ["1", "2", "0", "-1", "1"];

const returnConditions = ["sealed", "opened", "sealed", "sealed", "sealed"];

let returnedUnits = 0;
let totalRefund = 0;
let rejectedRequests = 0;
let remainingUnits = purchasedUnits;
let reportType = "full";

function getRefundRate(returnCondition) {
  let refundRate;
  switch (returnCondition) {
    case "sealed":
      refundRate = 1;
      break;
    case "opened":
      refundRate = 0.9;
      break;
    case "damaged":
      refundRate = 0;
      break;
    default:
      console.log("Invalid input!!");
      break;
  }
  return refundRate;
}

const calculateRefund = (price, quantity, refundRate) => {
  return price * quantity * refundRate;
};

for (let i = 0; i < returnQuantities.length; i++) {
  returnQuantities[i] = Number.isInteger(returnQuantities[i]);
  if (returnQuantities[i] === -1) {
    break;
  } else if (returnQuantities[i] === 0) {
    continue;
  } else if (returnQuantities[i] > remainingUnits) {
    rejectedRequests++;
  } else if (returnQuantities[i] > 0 && returnQuantities[i] <= remainingUnits) {
    totalRefund += calculateRefund(
      productPrice,
      returnQuantities[i],
      getRefundRate(returnConditions[i]),
    );
    returnedUnits += returnQuantities[i];
  } else {
    rejectedRequests++;
  }
  remainingUnits = purchasedUnits - returnedUnits;
}

let returnStatus =
  returnedUnits > 0 ? "Return Processed..." : "No valid Returns";

function displayReturnReport() {
  let reportMsg = "product Name: " + productName;
  console.log("====== PRODUCT RETURN REPORT ======");
  console.log("Store Name: " + storeName);
  console.log(reportMsg);
  console.log("Original Purchased Units: " + purchasedUnits);
  console.log("\nReturned Units: " + returnedUnits);
  console.log("Remaining Units: " + remainingUnits);
  console.log("\nTotal Refund: " + totalRefund);
  console.log("Rejected Requests: " + rejectedRequests);
  console.log("\nStatus: " + returnStatus);
}

function calculateRefundSummery() {
  console.log("\n====== PRODUCT REFUND SUMMARY ======");
  console.log("Total Refund: " + totalRefund);
  console.log("Number of returned units: " + returnedUnits);
  console.log("Number of rejected requests: " + rejectedRequests);
  console.log("Remaining Units: " + remainingUnits);
}

switch (reportType) {
  case "refund":
    console.log("Total Refund: " + totalRefund);
    break;
  case "Stock":
    console.log("Remaining Units: " + remainingUnits);
    break;
  case "full":
    displayReturnReport();
    calculateRefundSummery();
    break;
  default:
    console.log("Invalid Report type");
    break;
}
