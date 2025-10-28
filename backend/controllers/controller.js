import User from '../models/register.js';
import bcrypt from 'bcrypt';

export const registerUser = async (req, res) => {
  try {
    console.log('Request Body:', req.body);

    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      console.log('[❌] Missing fields:', req.body);
      return res.status(400).send('All fields are required');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('[❌] Email exists:', email);
      return res.status(400).send('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    console.log(`[✅] User registered: ${name} (${email})`);
    res.status(201).send('User registered successfully');
  } catch (err) {
    console.error('[💥] Registration Error:', err.message);
    res.status(500).send(err.message || 'Internal Server Error');
  }
};
