import jwt from 'jsonwebtoken';

const authArtist = async (req, res, next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorised user."
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(decoded.role !== "artist"){
            return res.status(403).json({
                message: "Sorry, you haven't access to create a music."
            })
        }

        req.user = decoded;
        next();
    } 

    catch (error) {
        return res.status(401).json({
            message: "Unauthorised user."
        })
    }
}

const authUser = async (req, res, next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorised User."
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "user"){
            return res.status(403).json({
                message: "Sorry, you haven't access to fetch musics."
            })
        }

        next()
    } catch (error) {
        return res.status(401).json({
            message: "Unauthorised user."
        })
    }
}

export {authArtist, authUser};