const storeName = "Tech Store";
const employeeName = "Alex";

const dailySales = ["1200", "800", "CLOSED", "1500", -1, "900"];

let totalSales = 0;
let salesDays = 0;
let reportType = "full";

const secondEmployeeName = "Sam";
const secondEmployeeSales = ["2000", "1800", "1200"];
let secondTotalSales = 0;
let secondSalesDays = 0;

for (let i = 0; i < dailySales.length; i++) {
  if (dailySales[i] === "CLOSED") {
    continue;
  } else {
    dailySales[i] = Number(dailySales[i]);
    if (dailySales[i] === -1) {
      break;
    } else {
      totalSales += dailySales[i];
      salesDays++;
    }
  }
}
for (let i = 0; i < secondEmployeeSales.length; i++) {
  if (secondEmployeeSales[i] === "CLOSED") {
    continue;
  } else {
    secondEmployeeSales[i] = Number(secondEmployeeSales[i]);
    if (secondEmployeeSales[i] === -1) {
      break;
    } else {
      secondTotalSales += secondEmployeeSales[i];
      secondSalesDays++;
    }
  }
}

function calculateAverageSales(totalSales, salesDays) {
  if (salesDays === 0) {
    return 0;
  } else {
    return totalSales / salesDays;
  }
}

const calculateCommission = (totalSales) => {
  let commissionRate;
  if (totalSales >= 3000) {
    commissionRate = 0.05;
  } else {
    commissionRate = 0.02;
  }
  return totalSales * commissionRate;
};

function getPerformanceStatus(totalSales) {
  if (totalSales >= 5000) {
    return "Excellent Performance";
  } else if (totalSales >= 3000) {
    return "Good Performance";
  } else {
    return "Needs Improvement";
  }
}

function displayEmployeeReport() {
  let reportMsg = "\nEmployee: " + employeeName;
  console.log("====== " + storeName + " ======");
  console.log(reportMsg);
  console.log("Total Sales: " + totalSales);
  console.log("Sales Days: " + salesDays);
  console.log(
    "Average Daily Sales: " +
      calculateAverageSales(totalSales, salesDays).toFixed(2),
  );
  console.log(
    "\nCommision Rate: " +
      (calculateCommission(totalSales) / totalSales) * 100 +
      "%",
  );
  console.log("Commision Amount: " + calculateCommission(totalSales));
  console.log("Performance: ", getPerformanceStatus(totalSales));
  console.log("===================================");
  return reportMsg;
}

function displaySecondEmployeeReport() {
  let reportMsg = "\nEmployee: " + secondEmployeeName;
  console.log(reportMsg);
  console.log("Total Sales: " + secondTotalSales);
  console.log("Sales Days: " + secondSalesDays);
  console.log(
    "Average Daily Sales: " +
      calculateAverageSales(secondTotalSales, secondSalesDays).toFixed(2),
  );
  console.log(
    "\nCommission Rate: " +
      (calculateCommission(secondTotalSales) / secondTotalSales) * 100 +
      "%",
  );
  console.log("Commission Amount: " + calculateCommission(secondTotalSales));
  console.log("Performance: ", getPerformanceStatus(secondTotalSales));
  console.log("===================================");
  return reportMsg;
}

switch (reportType) {
  case "total":
    console.log("Total Sales: " + totalSales);
    break;
  case "average":
    console.log(
      "Average Sales: " + calculateAverageSales(totalSales, salesDays),
    );
    break;
  case "full":
    displayEmployeeReport(); displaySecondEmployeeReport();
    break;
  default:
    console.log("Invalid Report type");
    break;
}
