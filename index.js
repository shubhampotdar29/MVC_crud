let express=require('express')
const connectionDB = require('./connection');
const { route } = require('./routes/worker');
const routes = require('./routes/worker');
let app=express()


//connection
connectionDB('mongodb://127.0.0.1:27017/jwelleryShop')
.then(()=>{
    console.log('Mongodb Connect');
}).catch((err)=>{
    console.log(err);
})


//middleware
app.use(express.json())
app.use(express.urlencoded({extended:true}))


//routes
app.use('/api/workers',routes)



app.listen(4200,()=>{console.log(`Server is Running at port number 4200`);
})