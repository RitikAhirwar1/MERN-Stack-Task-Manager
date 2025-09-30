const userModel = require("../Models/user.model");
const bcrypt = require("bcrypt");
const validator = require("validator")

const jwt = require("jsonwebtoken")

const createToken =(id) => {
    return jwt.sign({id}, process.env.SECRET_KEY)
}

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const response = await userModel.findOne({ email });  //findone give an object and if not get data so null(falsy) while find give [] if not find so empty and in js [] consider as truthy value 
        if (response) {
            return res.send({ success: false, msg: "Email id already exist" })
        }
        if (!validator.isEmail(email)) {
            return res.send({ success: false, msg: "Enter valid email" })
        }
        if (password.length < 8) {
            return res.send({ success: false, msg: "Enter 8 char strong password" })
        }

        const hashPass = await bcrypt.hash(password, 10)
        console.log(hashPass)

        const user = new userModel({ name, email, password: hashPass });
        await user.save();
        res.send({ success: true, msg: "user register successfully" })
        console.log("user register successfully")
    } catch (error) {

        console.log(error.message)
        res.send({ success: false, msg: "User not registered" })

    }
}

const loginUser = async (req,res) => {
    try {
        const {email, password} = req.body;

        const existUser = await userModel.findOne({ email })
        if (!existUser) {
            return res.send({ success: false, msg: "Enter valid Email" });
        }

        bcrypt.compare(password, existUser.password, (err, result) => {
            if (result) {
                const token = createToken(existUser._id)
                res.send({ success: true, msg: "Login successfully", token })
                console.log(token)
            }
            else {
                res.send({ success: false, msg: "Enter valid Credential" })
            }
        })
    } catch (error) {
        console.log(error)
        res.send({ success: false, msg: error.message })
    }
}

module.exports = { registerUser, loginUser }