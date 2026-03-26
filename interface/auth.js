const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Mock in-memory users for demo (no MongoDB needed)
const mockUsers = [
  { id: '1', fullName: 'Demo User', email: 'demo@tripora.com', passwordHash: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi' } // password: 'password'
];

// POST /api/auth/register (mock)
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if user exists in mock
    if (mockUsers.find(u => u.email === email)) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create mock user
    const newUser = {
      id: Date.now().toString(),
      fullName,
      email,
      passwordHash
    };
    mockUsers.push(newUser);

    // Generate JWT - FIXED with fallback key
    const secret = process.env.JWT_SECRET || 'tripora-mock-2024-super-secret-key-123';
    const token = jwt.sign({ id: newUser.id, fullName, email }, secret, { expiresIn: '7d' });

    res.status(201).json({ token, user: { id: newUser.id, fullName, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login (mock)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find mock user
    const mockUser = mockUsers.find(u => u.email === email);
    if (!mockUser) return res.status(400).json({ error: 'Invalid credentials' });

    // Check password
    const isMatch = await bcrypt.compare(password, mockUser.passwordHash);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    // Generate JWT - FIXED with fallback key
    const secret = process.env.JWT_SECRET || 'tripora-mock-2024-super-secret-key-123';
    const token = jwt.sign({ id: mockUser.id, fullName: mockUser.fullName, email: mockUser.email }, secret);

    res.json({ token, user: { id: mockUser.id, fullName: mockUser.fullName, email: mockUser.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
