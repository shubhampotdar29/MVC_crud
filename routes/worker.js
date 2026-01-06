let express=require('express')
const { handelGetAllData, handelGetSingleData, handelPostData, handelPatchData, handelDeleteData } = require('../controller/workers')

let routes=express.Router()

routes.get('/',handelGetAllData)

routes.get('/:id',handelGetSingleData)

routes.post('/',handelPostData)

routes.patch('/:id',handelPatchData)

routes.delete('/:id',handelDeleteData)


module.exports=routes

