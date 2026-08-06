const jwt = require("jsonwebtoken");
async function identifyUser(req,res,next){


const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message: "token is not provided , Unauthorized access"
        })
     
    }
    let decoded = null;

    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded)
    }
    catch(error){
        return res.status(401).json({
            message: "token is not valid , Unauthorized access"
        })
    }
    req.user = decoded;
    next();
}

module.exports = identifyUser;