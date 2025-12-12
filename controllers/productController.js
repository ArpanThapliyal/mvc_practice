const Product = require('../models/productModel');

//business logic

//get all products
const getProducts = async (req,res)=>{
    try {
        const allProducts = await Product.find();

        if(!allProducts || allProducts.length === 0){
            res.status(404).json({
                success: "false",
                message: "unabel to find the product"
            })
        }
        res.status(200).json({
            success: "true",
            products: allProducts
        })
        
    } 
    catch (err) {
        res.status(500).json({
            success: "false",
            message: err.message
        })
    }
}

//add new products
const addProduct =async (req,res) => {
   try{ 
        const {name, price, description, catagory} = req.body;
        const newProduct = new Product({name, price, description, catagory});
        await newProduct.save();

        res.status(200).json({
            success: "true",
            "new product": newProduct
        })
    }
    catch (err){
        res.status(500).json({
            success: "false",
            message: err.message
        })
    }
}

//update product
const updateProduct = async (req,res)=>{
    try {
        const {id} = req.params;
        const {name, price, description,catagory} = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            {name,price,description,catagory},
            {new:true}
        );

        if(!updateProduct){
            res.json({
                message: "cannot find the product!!"
            })
        }

        res.status(200).json({
            product: updatedProduct,
        })
        
    } 
    catch (err) {
        res.status(500).json({
            success: "false",
            message: err.message
        })
    }
    
}

//delete product
const deleteProduct = async (req,res)=>{
    try {
        const {id} = req.params;
        const deleteProduct = await Product.findByIdAndDelete(id);

        if(!deleteProduct){
            res.json({
                message: "no product found to delete"
            })
        }

        res.status(200).json({
            success: "true",
            product: deleteProduct
        })

    } 
    catch (err) {
        res.status(500).json({
            success: "false",
            message: err.message
        })
    }
}

module.exports = {getProducts,addProduct,updateProduct,deleteProduct};