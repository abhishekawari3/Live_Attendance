const jwt = require('jsonwebtoken');

function auth(req,res,next){
    const token = req.headers.authorization;
    if(!token){
        return res.status(401).json({
            message: "authorization token not provided",
        });
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        req.role = decoded.role;
        next();
    } catch(err){
        return res.status(401).json({
            message: "invalid authorization token",
            error: err.message,
        });
    }
}

    module.exports = auth;