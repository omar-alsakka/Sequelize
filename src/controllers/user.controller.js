const { UniqueConstraintError, ValidationError } = require('sequelize');
const { User } = require('../models');

async function signup(req, res) {
  try {
    const existingUser = await User.findOne({ where: { email: req.body.email } });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists.' });
    }

    const user = User.build(req.body);
    await user.save();
    return res.status(201).json({ message: 'User added successfully.' });
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      return res.status(409).json({ message: 'Email already exists.' });
    }
    if (error instanceof ValidationError || error.name === 'Error') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Unable to add user.' });
  }
}

async function upsertUser(req, res) {
  try {
    await User.upsert({ ...req.body, id: req.params.id }, { validate: false });
    return res.json({ message: 'User created or updated successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to create or update user.' });
  }
}

async function getByEmail(req, res) {
  try {
    const user = await User.findOne({ where: { email: req.query.email } });
    if (!user) {
      return res.status(404).json({ message: 'no user found' });
    }
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to find user.' });
  }
}

async function getById(req, res) {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['role'] }
    });
    if (!user) {
      return res.status(404).json({ message: 'no user found' });
    }
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to find user.' });
  }
}

module.exports = { signup, upsertUser, getByEmail, getById };
