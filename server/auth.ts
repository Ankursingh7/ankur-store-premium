import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { dbStore } from './db';
import { User } from '../src/types';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'ankur_saas_secret_key_102030';

// Extend Express Request object interface to store authenticated user info
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: 'Admin' | 'Member';
  };
}

// Authentication Protection Middleware
export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  // Token could be "Bearer <Token>" or just "<Token>"
  const token = authHeader && (authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader);

  if (!token) {
    res.status(401).json({ error: 'Access denied. Authenticating token missing from request headers.' });
    return;
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: 'Admin' | 'Member' };
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Session expired or invalid authentication token.' });
  }
};

// POST /api/auth/register
router.post('/register', (req: Request, res: Response): void => {
  try {
    const { name, email, password, role, gender } = req.body;

    // Validate inputs
    if (!name || !email || !password) {
      res.status(400).json({ error: 'Name, email, and password parameters are fully required.' });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({ error: 'Password length must measure at least 8 characters.' });
      return;
    }

    const users = dbStore.getUsers();
    
    // Check if duplicate email
    const duplicate = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (duplicate) {
      res.status(400).json({ error: 'An active account matches this email address.' });
      return;
    }

    // Hash Password
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Save profile metadata
    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role === 'Admin' || role === 'Member' ? role : 'Member',
      avatar: gender === 'female' 
        ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' // Beautiful female vector
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', // Beautiful male vector
      bio: 'Regular team member contributing to modern product listings.',
      createdAt: new Date().toISOString()
    };

    // Save back to DB
    users.push(newUser);
    dbStore.saveUsers(users);

    // Dynamic telemetry logging
    const activities = dbStore.getActivities();
    activities.unshift({
      id: `act-${Date.now()}`,
      userId: newUser.id,
      userName: newUser.name,
      userAvatar: newUser.avatar,
      action: `Created a brand new account and verified identity profiles.`,
      timestamp: new Date().toISOString(),
      type: 'auth'
    });
    dbStore.saveActivities(activities);

    // Issue JWT credentials token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Strip password from returned payload
    const { password: _, ...userSafe } = newUser;

    res.status(201).json({
      message: 'User account registered and initialized successfully.',
      token,
      user: userSafe
    });

  } catch (err: any) {
    console.error('Registration processing error:', err);
    res.status(500).json({ error: 'Critical server error while attempting user registration.' });
  }
});

// POST /api/auth/login
router.post('/login', (req: Request, res: Response): void => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password fields are fully required.' });
      return;
    }

    const users = dbStore.getUsers();
    const userMatched = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!userMatched) {
      res.status(401).json({ error: 'Credentials rejected. Account email matches no admin entries.' });
      return;
    }

    // Verify Password Crypt
    const passOk = bcrypt.compareSync(password, userMatched.password);
    if (!passOk) {
      res.status(401).json({ error: 'Credentials verification mismatch. Incorrect password entry.' });
      return;
    }

    // Issue Token
    const token = jwt.sign(
      { id: userMatched.id, email: userMatched.email, role: userMatched.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Dynamic login telemetry activity
    const activities = dbStore.getActivities();
    activities.unshift({
      id: `act-${Date.now()}`,
      userId: userMatched.id,
      userName: userMatched.name,
      userAvatar: userMatched.avatar,
      action: `Logged into administrative panel session.`,
      timestamp: new Date().toISOString(),
      type: 'auth'
    });
    dbStore.saveActivities(activities);

    const { password: _, ...userSafe } = userMatched;

    res.status(200).json({
      message: 'Authentication validated successfully. Welcome back!',
      token,
      user: userSafe
    });

  } catch (err: any) {
    console.error('Authentication process failure:', err);
    res.status(500).json({ error: 'Critical server authentication processing error.' });
  }
});

// GET /api/auth/profile
router.get('/profile', authenticateToken, (req: AuthenticatedRequest, res: Response): void => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(400).json({ error: 'Subject signature validation failed.' });
      return;
    }

    const users = dbStore.getUsers();
    const userDetails = users.find(u => u.id === userId);

    if (!userDetails) {
      res.status(404).json({ error: 'Active user profile details could not be found.' });
      return;
    }

    const { password: _, ...userSafe } = userDetails;
    res.status(200).json({ user: userSafe });

  } catch (err: any) {
    console.error('Profile fetching error:', err);
    res.status(500).json({ error: 'Backend error retrieving profile information.' });
  }
});

// PUT /api/auth/profile
router.put('/profile', authenticateToken, (req: AuthenticatedRequest, res: Response): void => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(400).json({ error: 'Subject signature validation failed.' });
      return;
    }

    const { name, bio, avatar, role } = req.body;
    const users = dbStore.getUsers();
    const uIndex = users.findIndex(u => u.id === userId);

    if (uIndex === -1) {
      res.status(404).json({ error: 'Active user profile details could not be found.' });
      return;
    }

    // Update details
    if (name) users[uIndex].name = name;
    if (bio !== undefined) users[uIndex].bio = bio;
    if (avatar) users[uIndex].avatar = avatar;
    if (role && (role === 'Admin' || role === 'Member')) users[uIndex].role = role;

    dbStore.saveUsers(users);

    const { password: _, ...userSafe } = users[uIndex];

    // Activity logging
    const activities = dbStore.getActivities();
    activities.unshift({
      id: `act-${Date.now()}`,
      userId: userSafe.id,
      userName: userSafe.name,
      userAvatar: userSafe.avatar,
      action: `Modified details, administrative parameters and profile settings.`,
      timestamp: new Date().toISOString(),
      type: 'profile'
    });
    dbStore.saveActivities(activities);

    res.status(200).json({
      message: 'Account updated successfully.',
      user: userSafe
    });

  } catch (err: any) {
    console.error('Profile adjustment error:', err);
    res.status(500).json({ error: 'Critical error while updating user parameters.' });
  }
});

export default router;
