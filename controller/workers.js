const User=require('../model/workers')

async function handelGetAllData(req,res)
{
    const result=await User.find()
    return res.json(result)
}

async function handelGetSingleData(req,res)
{
    const id=req.params.id
    const result= await User.findById(id)
    res.json(result)
}

async function handelPostData(req,res)
{
    let body=req.body
    await User.create({
        name:body.name,
        city:body.city
    })
    res.json({msg:"data posted"})
}

async function handelPatchData(req,res)
{
    const id=req.params.id
    const body=req.body
    await User.findByIdAndUpdate(id,{...body})
    res.json({msg:"Data Updated"})

}

async function handelDeleteData(req,res)
{
    let id=req.params.id
    let body=req.body

    await User.findByIdAndDelete(id,{...body})
    res.json({msg:"Data deleted"})
}


module.exports={handelGetAllData,handelGetSingleData,handelPostData,handelPatchData,handelDeleteData}