const service = require("./../Service/products_service");
async function getAllProducts(req,res,next){
    try{
        const products=await service.getAllProducts();
        return res.status(200).json({
            message:"get all products are successfully",
            prod:products
        });
    }catch(error){
      next(error);
    }
}

async function getProductByID(req,res,next){
    try{
        const id = req.params.id;
        const productById=await service.getProductByID(id);
        if(!productById){
            return res.status(404).json({
                message:"product is not found"
            });
        }
        return res.status(200).json({
            message:"successfully",
            prodId:productById
        });
    }catch(error){
       next(error);}
}

async function createProduct(req,res,next){
    try{
        const prod = req.body;
        await service.createProduct(prod);
        return res.status(201).json({
            message:"product is created successfully",
            product:prod
        });
    }catch(error){
        next(error);
    }
}

async function updateStatusById(req,res,next){
    try{
        const id=req.params.id;
        const status = req.body.status;
        const updateProd=await service.updateStatusById(id,{status});
        if (!updateProd) {
      return res.status(404).json({ message: "product not found" });}
      res.status(200).json({
      message:"product is updated !",
      updateProd:updateProd
   });
    }catch(error){next(error);}
}

async function getHealth(req,res,next){
    try{
        await service.getHealth();
       return res.status(200).json({
            message:"success"
        });
    }catch(error){next(error);}
}

module.exports={
    getAllProducts,getProductByID,createProduct,updateStatusById,getHealth
}


