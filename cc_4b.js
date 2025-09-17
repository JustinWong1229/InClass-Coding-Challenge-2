let products = [
    {SKU: "SKU-1234", Name: "Airpod", Category: "Electronic", Price:199.99, Inventory: 25},
    {SKU: "SKU-5678", Name: "Hoodie", Category: "Household", Price:25.00, Inventory: 5},
    {SKU: "SKU-9811", Name: "Glasses", Category: "Apparael", Price: 75.00, Inventory: 9},
    {SKU: "SKU-7648", Name: "Ring", Category: "Apparael", Price: 35.00, Inventory: 7},
    {SKU: "SKU-4676", Name: "Pear", Category: "Groceries", Price: 5, Inventory: 3}

];
console.log(products);
for(let product in products) {

    let discount = 0;
    switch(product.Category){
    case "Electronic":
        discount = 0.20;
        break;
        case "Apparael":
            discount = 0.10;
            break;
        case "Household":
        case "Groceries":
        discount = 0.10;
        break;
        default:
         discount = 0;
    
   }
   
   let promoPrice = product.price - (product.price * discount);
   product.promoPrice = promoPrice.toFixed(2);
}
console.log(products);

let customerType = [
    
]


