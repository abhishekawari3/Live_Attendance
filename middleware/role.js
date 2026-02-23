
function allowRoles(...roles){
    return function(req,res,next){
        if(!roles.includes(req.role)){
            res.status(403).json({
                message: "access denied",
            })
        }
        else{
            next();
        }
    }
}

module.exports = allowRoles;