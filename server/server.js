import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_for_ccpp_portal';

// Enable CORS and JSON parsing
app.use(cors({
  origin: true, // Allow all origins for dev simplicity, or configure explicitly
  credentials: true
}));
app.use(express.json());

// In-Memory User Database
// Prepopulated with standard users
const users = [];

// Initialize database with default users
const initDefaultUsers = async () => {
  const adminHash = await bcrypt.hash('password123', 10);
  const studentHash = await bcrypt.hash('studypassword', 10);

  users.push({
    id: '1',
    username: 'admin',
    name: 'Administrator',
    password: adminHash,
    role: 'Admin',
    createdAt: new Date().toISOString()
  });

  users.push({
    id: '2',
    username: 'student',
    name: 'Standard Student',
    password: studentHash,
    role: 'Student',
    createdAt: new Date().toISOString()
  });
};

initDefaultUsers().catch(console.error);

// Logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Auth Routes

// 1. User Registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, name, password } = req.body;

    if (!username || !name || !password) {
      return res.status(400).json({ error: 'Please provide username, name and password' });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ error: 'Username is already taken' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Hash password and store user
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: String(users.length + 1),
      username: username.toLowerCase(),
      name,
      password: hashedPassword,
      role: 'Student',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    console.log(`Registered user: ${newUser.username}`);

    // Generate JWT Token
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, name: newUser.name, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        name: newUser.name,
        role: newUser.role
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// 2. User Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Please provide username and password' });
    }

    // Find user
    const user = users.find(u => u.username.toLowerCase() === username.trim().toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user.id, username: user.username, name: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// 3. Verify Session / Token Verification
app.get('/api/auth/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided, access denied' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return res.json({
      valid: true,
      user: {
        id: decoded.id,
        username: decoded.username,
        name: decoded.name,
        role: decoded.role
      }
    });
  } catch (error) {
    return res.status(401).json({ error: 'Token is invalid or expired' });
  }
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', usersCount: users.length });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=============================================`);
  console.log(` Backend Auth Server running on port ${PORT} `);
  console.log(` Predefined Accounts:`);
  console.log(`   - admin / password123`);
  console.log(`   - student / studypassword`);
  console.log(`=============================================`);
});
