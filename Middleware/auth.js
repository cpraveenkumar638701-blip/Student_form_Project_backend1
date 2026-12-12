
   module.exports=(req,res,next)=>{
    const token=req.headers.authorization;
    if(token!==`Bearer ${process.env.DEMO_TOKEN}`){
        return res.status(401).json({
            message:"please login first"
            
        });
    }

    next();

    };