const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');

// GET /api/drivers - Get all verified drivers
router.get('/', async (req, res, next) => {
  try {
    const drivers = await Driver.findAll();

    res.json({
      success: true,
      data: drivers
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/drivers/active - Get active drivers
router.get('/active', async (req, res, next) => {
  try {
    const drivers = await Driver.findActive();

    res.json({
      success: true,
      data: drivers
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/drivers/:id - Get driver details
router.get('/:id', async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found'
      });
    }

    res.json({
      success: true,
      data: driver
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
