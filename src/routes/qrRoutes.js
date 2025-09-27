const express = require('express');
const QRCode = require('qrcode');
const router = express.Router();

// Generate QR code as PNG buffer
router.post('/generate', async (req, res) => {
  try {
    const { text, options = {} } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ 
        error: 'Text content is required' 
      });
    }

    // Default QR code options
    const qrOptions = {
      type: 'png',
      quality: 0.92,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      width: options.width || 256,
      ...options
    };

    // Generate QR code
    const qrCodeBuffer = await QRCode.toBuffer(text, qrOptions);
    
    // Set response headers
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Length', qrCodeBuffer.length);
    res.setHeader('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
    
    res.send(qrCodeBuffer);
  } catch (error) {
    console.error('QR Code generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate QR code',
      message: error.message 
    });
  }
});

// Generate QR code as data URL
router.post('/generate-data-url', async (req, res) => {
  try {
    const { text, options = {} } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ 
        error: 'Text content is required' 
      });
    }

    // Default QR code options
    const qrOptions = {
      type: 'png',
      quality: 0.92,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      width: options.width || 256,
      ...options
    };

    // Generate QR code as data URL
    const qrCodeDataURL = await QRCode.toDataURL(text, qrOptions);
    
    res.json({ 
      success: true,
      dataURL: qrCodeDataURL,
      text: text,
      options: qrOptions
    });
  } catch (error) {
    console.error('QR Code generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate QR code',
      message: error.message 
    });
  }
});

// Generate QR code as SVG
router.post('/generate-svg', async (req, res) => {
  try {
    const { text, options = {} } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ 
        error: 'Text content is required' 
      });
    }

    // Default QR code options for SVG
    const qrOptions = {
      type: 'svg',
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      width: options.width || 256,
      ...options
    };

    // Generate QR code as SVG
    const qrCodeSVG = await QRCode.toString(text, qrOptions);
    
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    
    res.send(qrCodeSVG);
  } catch (error) {
    console.error('QR Code generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate QR code',
      message: error.message 
    });
  }
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'QR Code Generator API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
