

function isAuthenticated(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        req.status(401).json({
            error: "Authentication required",
        })
    }


    req.userId = 1;
    next();

}

module.exports = { isAuthenticated };