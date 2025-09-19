const express = require('express');
const FormResponse = require('../models/FormResponse');

const router = express.Router();

router.post('/response', async (req, res) => {
  try {
    const { name, email, phonenumber } = req.body;

    if (!name || !email || !phonenumber) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields. Please provide name, email, and phonenumber in the request body.',
        requiredFields: ['name', 'email', 'phonenumber']
      });
    }

    const responseData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phonenumber: phonenumber.trim(),
      timestamp: new Date()
    };

    // Save to MongoDB
    const newResponse = new FormResponse(responseData);
    const savedResponse = await newResponse.save();

    // Send response back to client
    res.status(201).json({
      success: true,
      message: 'Form response saved successfully!',
      data: savedResponse,
      id: savedResponse._id
    });

    console.log('New form response saved:', savedResponse._id);

  } catch (error) {
    console.error('Error saving form response:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error saving form response',
      error: error.message
    });
  }
});

module.exports = router;
