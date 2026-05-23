const jwt = require("jsonwebtoken");
function authMiddleware(req,res,next){
  try{
    auth=req.headers.authorization;
    if(!auth){
        return res.status(401).json({
            message:"token is missing"
        });
    }
    const token=auth.split(" ")[1];
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.user=decoded;
    next();
  }catch(error){
    return res.status(401).json({
        message:"invalid token",
        error:error
    });

  }
}

module.exports=authMiddleware;

