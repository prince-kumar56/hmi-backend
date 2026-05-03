const Alert = require('../models/Alert');
const Machine = require('../models/Machine');

const getAlerts = async (req, res) => {
  try {
    let where = {};
    if (req.user.role === 'operator') {
      where.priority = 'HIGH';
    }
    const alerts = await Alert.findAll({
      where,
      order: [['createdAt', 'DESC']]
    });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAlert = async (req, res) => {
  try {
    const alert = await Alert.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json({ message: '✅ Alert created', alert });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMachines = async (req, res) => {
  try {
    const machines = await Machine.findAll();
    res.json(machines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const seedMachines = async (req, res) => {
  try {
    await Machine.destroy({ truncate: true });
    const machines = [
      { machineId: 'M001', name: 'Compressor A', location: 'Zone 1', status: 'running', temperature: 75, pressure: 120, vibration: 0.3 },
      { machineId: 'M002', name: 'Pump B', location: 'Zone 2', status: 'fault', temperature: 95, pressure: 180, vibration: 1.2 },
      { machineId: 'M003', name: 'Motor C', location: 'Zone 3', status: 'maintenance', temperature: 60, pressure: 100, vibration: 0.5 },
    ];
    await Machine.bulkCreate(machines);
    res.json({ message: '✅ Machines seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAlerts, createAlert, getMachines, seedMachines };