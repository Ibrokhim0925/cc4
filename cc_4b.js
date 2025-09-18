// Coding Challange 4b 

// Step 2: Product list 
const products = [

    {sku: "D-300", name: "Keyboard", category: "electronics", price: 59.99, invnetory: 23 },
    {sku: "M-300", name: "Socks", category: "apparel", price: 15.30, invnetory: 45 },
    {sku: "X-300", name: "Cereal", category: "groceries", price: 7.92, invnetory: 203 },
    {sku: "Z-300", name: "Cleaning wipes", category: "household", price: 14.75, invnetory: 57 },
    {sku: "W-300", name: "tomato sauce", category: "groceries", price: 59.99, invnetory: 126 },
];

// Step 3: Applying category discounts 
for (let product of products) {
    let discount = 0;
    switch (product.category) {
        case "electronics":
            discount = .2
            break; 
        case "groceries":
        case "household":
            discount = .1
            break;
        case "apparel":
            discount = .15
            break;
    }
    product.promoPrice = (product.price * (1 - discount));
    
}

console.log(products)
// products.forEach(applyCategoryDiscount);
// console.log("Products with Promo prices:", products);

// Step 4: Cusotmer specific discounts

let customerTypes = ["student", "senior"];

function getCustomerDiscountRate(type) {
    if (type === "student")  {
        return 0.05;  
    } else if (type === "senior") {
        return 0.07;
    } else {
        return 0;
    }
       
}
