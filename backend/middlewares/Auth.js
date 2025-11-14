import jwt from "jsonwebtoken";
import dotevn from "dotenv";
dotevn.config();

export const ensureAuthentication = (req, res, next) => {
  const auth = req.headers["authorization"];
  if (!auth) {
    return res.status(403).json({
      message: "Unauthorized, JWT toke is required !",
    });
  }

  try {
    const decode = jwt.verify(auth, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(403).json({
      message: "Unauthorized, JWT toke is expired or wrong !",
    });
  }
};
