const jwt = require("jsonwebtoken");

async function identifyUser(req,res,next){

    
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
    // If no token is provided in cookies or authorization header, return 401 Unauthorized status
    if(!token){
        return res.status(401).json({
            message: "Token is not provided, Unauthorized access"
        })
    }
    let decoded = null;

    try{
        // Verify token authenticity using secret key from environment variables
        decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded)
    }
    catch(error){
        // If token verification fails (invalid or expired token), return 401 Unauthorized status
        return res.status(401).json({
            message: "token is not valid , Unauthorized access"
        })
    }
    // Attach decoded token payload (user information) to request object
    req.user = decoded;
    // Pass control to the next middleware or controller function
    next();
}

// Export the middleware function
module.exports = identifyUser;