const {model,schema, Schema} = require('mongoose');

const ProductSchema = new Schema({
    name: {
        type: String,
        require: true,
        maxlength: 50
    },
    price: {
        type : String,
        required: true
    },
    description : {
        type: String,
        required: true
    },
    catagory: {
        type: String,
        required: true
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
}) 

const ProductModel = model('Product',ProductSchema);

module.exports = ProductModel;