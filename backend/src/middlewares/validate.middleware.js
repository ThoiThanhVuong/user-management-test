const joi = require("joi");
exports.validateCreateUser =(req,res,next)=>{
    const schema =joi.object({
        email:joi.string().email().required(),
        firstName:joi.string().min(2).required(),
        lastName:joi.string().min(2).required(),
        password:joi.string().min(2).required()
    })
    const {error}= schema.validate(req.body)
    if(error){
        return res.status(400).json({
            message:error.details[0].message
        })
    }
    next();
}