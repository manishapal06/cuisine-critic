const mongoose = require('mongoose');
const Restaurant= require('./restaurantModel');
const { text } = require('express');
const Reviewschema=new mongoose.Schema({
    text:{
        type:String,
        required:[true,'Review text required'],
        minlength:[10,'Review must be at least 10 characters'],
    },
    rating:{
        type:Number,
        required:[true,'Rating required'],
        min:1,
        max:5,
    },
restaurant:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Restaurant',
    required:true,
},
    
},{
    timestamps:true,
});
Reviewschema.statics.calcAverageRating=async function(restaurant){
    const stats=await this.aggregate([
        { $match:{restaurant:mongoose.Types.ObjectId(restaurantId)}},
        {
            $group:{
                _id:'$restaurant',
                avgRating:{
                    $avg:'$rating'},
                    nRating:{ $sum:1},
                },
            },
        
    ]);
    if(stats.length>0){
        const avg=parseFloat(stats[0].avgRating.toFixed(1));
        await
        Restaurant.findByIdAndUpdate(restaurantID,{
            averageRating:avg})
    }else{
        await Restaurant.findByIdAndUpdate(restaurnatId,{
            averageRating:0});
    }
};
const Review=mongoose.model('Review',Reviewschema);
    module.exports=Review;