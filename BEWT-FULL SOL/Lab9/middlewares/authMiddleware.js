const authMiddleware = (req, res, next) => {
    if (req.query.pass === '9999') {
        next();
    }
    else {
        res.send({
            success: false,
            msg: "Something went wrong!"
        })
    }
}
module.exports = authMiddleware;