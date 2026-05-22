function validate(schema){
    return(req,res,next)=>{
    try{
        schema.parse(req.body);
        next();
    }catch(error){
        res.status(400).json({
       message:"validation is failed",
       error:error
        });
    }
    }
}

module.exports=validate;