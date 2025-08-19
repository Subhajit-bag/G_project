import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
  const { userToken, token } = req.cookies;
  const authToken = userToken || token;

  if (!authToken) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  try {
    const decoded = jwt.verify(authToken, process.env.JWT_SECRET);
    req.user = decoded;
    req.userId = decoded.id; // ✅ This is the main fix
    req.user._id = decoded.id; // Added for compatibility with controller expecting req.user._id
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized: Invalid or expired token' });
  }
};

export default authUser;
