const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
    const token = req.header("Authorization");
    if (!token) {
        return res.status(401).json({
        message: "Access Denied"
        });
    }
    try {
        const verify = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        req.user = verify;
        next();
    } catch (err) {
    res.status(401).json({
    message: "Invalid Token"
});
}

};