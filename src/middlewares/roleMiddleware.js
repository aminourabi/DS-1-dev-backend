// Middleware باش يتحكم في الـ access حسب role
module.exports = function(roles = []) {
    //kan 7atit role wahda bark
    if (typeof roles === "string") {
        roles = [roles];
    }

    return (req, res, next) => {
        // lazim yken req.user mawjoud ba3id authMiddleware
        if (!req.user) {
            return res.status(401).json({ message: "Accès refusé" });
        }
        //nchef kan role mta3e il mosta5dim fi role ili 3ande fihem il 7a9
      
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Accès interdit: rôle non autorisé" });
        }

        // kel chay mrigle
        next();
    };
};
