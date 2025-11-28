const verifyAdmin = async (req, res) => {
    if(!req.user || !req.user.isAdmin){
        res.sendStatus(403)
    }else{
        next();
    }
}

export default verifyAdmin