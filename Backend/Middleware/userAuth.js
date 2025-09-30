const jwt = require('jsonwebtoken')

const userAuth = async (req, res, next) => {

    const { token } = req.headers;

    if (!token) {
        return res.send({ success: false, msg: "not Authorized Login Again" })
    }
        try {
            const token_decode = jwt.verify(token, process.env.SECRET_KEY)
            
            // Initialize req.body if it doesn't exist (for GET requests)
            if (!req.body) {
                req.body = {};
            }
            
            // Set userId in both body and query for flexibility
            req.body.userId = token_decode.id;
            
            // Also set in req.userId for direct access
            req.userId = token_decode.id;
            
            console.log("User authenticated:", token_decode.id);
            next();
        }
        catch (error) {
            console.log(error)
            res.send({ success: false, msg: error.message })
        }
    }


module.exports = userAuth
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZDYxNWQyNTc3YzNlZTg1MGM5NWU1YyIsImlhdCI6MTc1ODg2MjIyMn0.i-fh47j1hwoeX0HdorkoB0McRAaIv_UNFWNJK3ZUrxM