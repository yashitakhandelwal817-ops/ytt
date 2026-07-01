const express = require('express');
const router = express.Router();
const Fleet = require('../models/Fleet');

// GET /api/fleet - Get all available vehicles
router.get('/', async (req, res, next) => {
  try {
    const fleet = await Fleet.findAll();

    res.json({
      success: true,
      data: fleet
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/fleet/type/:vehicleType - Get vehicles by type
router.get('/type/:vehicleType', async (req, res, next) => {
  try {
    const { vehicleType } = req.params;
    const vehicles = await Fleet.findByType(vehicleType);

    res.json({
      success: true,
      data: vehicles
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/fleet/pricing - Get fare pricing
router.get('/pricing', async (req, res, next) => {
  try {
    const pricing = await Fleet.getPricing();

    res.json({
      success: true,
      data: pricing
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
