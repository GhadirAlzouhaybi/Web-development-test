const Product = require('./../Model/Product');
async function createProduct(product){
    const prod = new Product(product);
    return await prod.save();
}

async function getAllProducts(){
    return await Product.find();
}

async function getProductByID(id){
    return await Product.findById(id);
}

async function updateStatusById(id,data){
    return await Product.findByIdAndUpdate(id,data);
}

async function getHealth(){
    return await "hello health";
}
module.exports={
    createProduct,getAllProducts,getProductByID,updateStatusById,getHealth
}