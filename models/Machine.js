const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Machine = sequelize.define('Machine', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  machineId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  location: DataTypes.STRING,
  status: {
    type: DataTypes.ENUM('running', 'stopped', 'maintenance', 'fault'),
    defaultValue: 'running'
  },
  temperature: DataTypes.FLOAT,
  pressure: DataTypes.FLOAT,
  vibration: DataTypes.FLOAT
}, { timestamps: true });

module.exports = Machine;