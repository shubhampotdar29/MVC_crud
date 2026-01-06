let mongoose=require('mongoose')

//schema
let workersschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    }
},{timestamps:true})

let User=mongoose.model('workers',workersschema)

module.exports=User