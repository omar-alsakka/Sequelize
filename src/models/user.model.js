const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

function checkNameLength(user) {
  if (!user.name || user.name.length <= 2) {
    throw new Error('Name must be longer than 2 characters.');
  }
}

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      checkPasswordLength() {
        if (!this.password || this.password.length <= 6) {
          throw new Error('Password must be longer than 6 characters.');
        }
      }
    }
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    allowNull: false,
    defaultValue: 'user'
  }
}, {
  hooks: {
    beforeCreate: checkNameLength
  }
});

module.exports = User;
