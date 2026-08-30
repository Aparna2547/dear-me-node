import User from '../model/user.js';
import bcrypt from 'bcryptjs';  
import jwt from 'jsonwebtoken';

const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
        expiresIn: process.env.TOKEN_EXPIRES_IN || '1d',
    });

    res.json({ token });
};

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    if (user) {
      const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: process.env.TOKEN_EXPIRES_IN || '1d' }
      );
      console.log(token);
      return res.status(201).json({ message: 'User registered', token });
    } else {
      return res.status(400).json({ message: 'Error creating user' });
    }

  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const profile = async (req, res) => {
  try {
    console.log(req.user);
    const user = await User.findOne({ email: req.user.email }).select('-password');
    return res.status(200).json({ message: 'Profile details fetched successfully', user });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error', error: e.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const user = await User.findOneAndUpdate({ email: req.user.email }, { name, email, phone }, { new: true }).select('-password');
    return res.status(200).json({ message: 'Profile updated successfully', data: null });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error', error: e.message });
  }
};

export { login, signup, profile,updateProfile };