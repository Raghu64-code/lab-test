const jwt = require("jsonwebtoken");

// simple blacklist
const blacklist = [];

const auth = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ msg: "No token, access denied" });
  }

  if (blacklist.includes(token)) {
    return res.status(401).json({ msg: "Token is logged out" });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    req.token = token; // save token for logout
    next();
  } catch (err) {
    res.status(400).json({ msg: "Invalid token" });
  }
};

// export both
module.exports = { auth, blacklist };