const storeName = "Tech Store";
console.log("===========================")
console.log("Store Name: "+storeName)
//first product
let productName = "Laptop";
let productPrice = 1500;
let productQuantity = 4;
// display product information
function displayProductInfo(name,price,quantity){
    console.log("Product Name: "+name);
    console.log("Product Price: "+price);
    console.log("Product Quantity: "+quantity);
}
//calculate total price
function calculateTotalPrice(price,quantity){
    let totalPrice = price * quantity;
    return totalPrice;
}
//calculate discount on a single product
const calculateDiscount = (price) => {
    let discountRate = 0.1;

    if (price >= 2000) {
        return price * discountRate;
    }

    return 0;
};

function generateSalesReport(){
    let reportMessage = "Report Msg: product Recorded";
    console.log(reportMessage);
}

// function calling
displayProductInfo(productName,productPrice,productQuantity);
let totalPrice = calculateTotalPrice(productPrice,productQuantity);
console.log("Total price: "+totalPrice);
let discountAmount = calculateDiscount(totalPrice);
console.log("Discounted Amount: "+discountAmount);
let finalPrice = totalPrice - discountAmount;
console.log("Final Price: "+finalPrice);
let reportMsg = generateSalesReport();

// Second product 
let secondProductName = "Mouse";
let secondProductPrice = 300;
let secondProductQuantity = 5;

console.log("===========================")
console.log()
console.log("===========================")
// recalling the above functions
displayProductInfo(secondProductName,secondProductPrice,secondProductQuantity);
totalPrice = calculateTotalPrice(secondProductPrice,secondProductQuantity);
console.log("Total price: "+totalPrice);
discountAmount = calculateDiscount(totalPrice);
console.log("Discounted Amount: "+discountAmount);
finalPrice = totalPrice - discountAmount;
console.log("Final Price: "+finalPrice);
reportMsg = generateSalesReport();
console.log("===========================")