import jwt from "jsonwebtoken";

export function setUser(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.SECRET_KEY, {
    expiresIn: "1d",
  });
}

export default setUser