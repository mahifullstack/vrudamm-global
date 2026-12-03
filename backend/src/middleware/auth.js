import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'vrudamm_demo_jwt_secret_change_in_prod';

export function signAdminToken(admin) {
  return jwt.sign(
    {
      sub: admin.id || admin._id,
      email: admin.email,
      role: admin.role || 'admin',
      name: admin.name || 'Vrudamm Admin',
    },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
}

export function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session token' });
  }
}
