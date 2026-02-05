const User = require("../models/user.model")


const signUp = async(req, res)=>{
    const {userName, password, email} = req.body;


    try{
        const newUser = await User.create({userName, password, email})
        return res.status(200).json(
            {
                success : true, 
                data : newUser,
                message : "Singnup successfull"
            }
        )

    }catch(err){
        res.status(500).json(
            {
                success : false,
                message : err.message
            }
        )
    }

}

const login = async(req, res)=>{
    const {userName, password} = req.body;

    try{
        const existingUser = await User.findOne({userName})
        return res.status(200).json(
            {
                success : true, 
                data : existingUser,
                message : "login successfull"
            }
        )

    }catch(err){
        return res.status(500).json(
            {
                success : false,
                message : err.message
            }
        )
    }
}

module.exports = {signUp, login}
