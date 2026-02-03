function product(id, name, price, quantity, category, isValiable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isValiable = isValiable;
}
let products = [
    new product(1, "Iphone 14", 300000000, 5, "Phone", true),
    new product(2, "Samsung S23", 25000000, 10, "Phone", true),
    new product(3, "Xiaomi 13", 20000000, 0, "Phone", false),
    new product(4, "Oppo Reno 8", 15000000, 8, "Phone", true),
    new product(5, "Vivo V27", 12000000, 15, "Phone", true),
    new product(6, "Nokia X20", 10000000, 0, "Phone", false),
    new product(7, "Kẹp tóc", 50000, 50, "Accessories", true),
    new product(8, "Dây chuyền", 200000, 30, "Accessories", true),
    new product(9, "Bông tai", 150000, 0, "Accessories", false),
    new product(10, "Vòng tay", 100000, 20, "Accessories", true),
    new product(11, "Mũ bảo hiểm", 300000, 25, "Accessories", true),
];



let productdetail = products.map(product => ({ name: product.name, price: product.price }));
console.log(productdetail);

function filterConkho(){
    let conkho = products.filter(product => product.quantity>0);
    console.log(conkho);
}
filterConkho();
function checkpriceproduct(){
    let checkprice = products.filter(product => product.price > 30000000);
    if(checkprice.length > 0){
        console.log("Có sản phẩm trên 30 triệu");
    }
    else{
        console.log("Không có sản phẩm trên 30 triệu");
    }
}
checkpriceproduct();

function checkAccessoriesAvaliable(){
    let filterAccessoriesisAvalible = products.filter(product => product.category === "Accessories" && product.isValiable === true);
    let filterAccessories = products.filter(product => product.category === "Accessories");
    if(filterAccessoriesisAvalible.length===filterAccessories.length){
        console.log("Tất cả phụ kiện đều đang được bán");
    }
    else{
        console.log("Không phải tất cả phụ kiện đều đang được bán");
    }
}
checkAccessoriesAvaliable();

function totalPriceProducts(){
    let totalPrice = products.reduce((total, product) => total + product.price * product.quantity, 0);
    console.log("Tổng giá trị hàng trong kho: " + totalPrice);
}
totalPriceProducts();

function listproduct(){
    for (const producty of products) {
        console.log(producty.name, producty.category, producty.isValiable ? "Còn hàng" : "Hết hàng");
    }
}
listproduct();

function listproductforin(){
    for (const index in products) {
        const producty = products[index];
        console.log(producty);
    }
}
listproductforin();

function listproductIsValiable(){
    let productIsValiable = products.filter(product => product.isValiable === true && product.quantity > 0);
    console.log("Danh sách sản phẩm đang được bán:");
    for (const producty of productIsValiable) {
        console.log(producty);
    }
}
listproductIsValiable();