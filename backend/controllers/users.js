const User = require("../models/user");

module.exports.signup = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            res.json({ success: true, message: "Welcome to Wanderlust!", user: registeredUser });
        });
    } catch (e) {
        res.status(400).json({ success: false, message: e.message });
    }
};

module.exports.login = (req, res) => {
    res.json({ success: true, message: "welcome back to wanderlust", user: req.user });
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        res.json({ success: true, message: "you are logged out!" });
    });
};
