const mongoose=require('mongoose');
const RestaurantSchema=new mongoose.Schema({
    name:{
        type: String,
        required:[true,'Restaurant nam required'],
        unique:true,
        trim:true,
    },
    cuisine:{
        type:String,
        required:true,
        enum:['Italian','Mexican','Indian','Chinese','Others'],
    },
    address:{
        type:String,
        required:true,
    },
    averageRating:{
        type:Number,
        default:0,
    },
},{
    timestamps:true,
});
const Restaurant=mongoose.model('Restaurant',RestaurantSchema);
module.exports=Restaurant;