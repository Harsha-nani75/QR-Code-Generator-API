# QR Code Generator API

A modern, full-stack QR Code Generator built with Node.js, Express, and a beautiful web interface. Generate QR codes for text, URLs, WiFi credentials, contact information, and more.

## ✨ Features

- **Modern Web UI**: Beautiful, responsive interface with gradient design
- **Multiple Formats**: Generate QR codes as PNG or SVG
- **Customizable Options**: Adjust size, colors, and margin
- **Quick Examples**: Pre-built templates for common use cases
- **Download Support**: Save QR codes in multiple formats
- **RESTful API**: Clean API endpoints for integration
- **Real-time Generation**: Instant QR code generation
- **Mobile Responsive**: Works perfectly on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14.0.0 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <your-repo-url>
   cd QR-Code-Generator-API
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Development Mode

For development with auto-restart:
```bash
npm run dev
```

## 📁 Project Structure

```
QR-Code-Generator-API/
├── src/
│   ├── server.js          # Main Express server
│   └── routes/
│       └── qrRoutes.js    # QR code API routes
├── public/
│   ├── index.html         # Main web interface
│   ├── styles.css         # CSS styling
│   └── script.js          # Frontend JavaScript
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🔗 API Endpoints

### Generate QR Code (PNG Buffer)
```
POST /api/qr/generate
Content-Type: application/json

{
  "text": "Your text here",
  "options": {
    "width": 256,
    "color": {
      "dark": "#000000",
      "light": "#FFFFFF"
    },
    "margin": 1
  }
}
```

### Generate QR Code (Data URL)
```
POST /api/qr/generate-data-url
Content-Type: application/json

{
  "text": "Your text here",
  "options": {
    "width": 256,
    "color": {
      "dark": "#000000",
      "light": "#FFFFFF"
    },
    "margin": 1
  }
}
```

### Generate QR Code (SVG)
```
POST /api/qr/generate-svg
Content-Type: application/json

{
  "text": "Your text here",
  "options": {
    "width": 256,
    "color": {
      "dark": "#000000",
      "light": "#FFFFFF"
    },
    "margin": 1
  }
}
```

### Health Check
```
GET /api/qr/health
```

## 🎨 Web Interface Features

### Input Options
- **Text Area**: Enter any text, URL, or data
- **Size Selection**: Choose from 128px to 1024px
- **Color Customization**: Set foreground and background colors
- **Margin Control**: Adjust QR code margins

### Quick Examples
- **URLs**: Google, websites
- **Contact**: Email, phone numbers
- **Messaging**: SMS with pre-filled content
- **WiFi**: Network credentials
- **Plain Text**: Any custom text

### Download Options
- **PNG Format**: High-quality raster images
- **SVG Format**: Scalable vector graphics

## 🛠️ Usage Examples

### Basic Text QR Code
```javascript
const response = await fetch('/api/qr/generate-data-url', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'Hello, World!' })
});
const data = await response.json();
console.log(data.dataURL); // Base64 data URL
```

### Custom Styled QR Code
```javascript
const response = await fetch('/api/qr/generate-data-url', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: 'https://example.com',
    options: {
      width: 512,
      color: { dark: '#FF0000', light: '#FFFF00' },
      margin: 2
    }
  })
});
```

### WiFi QR Code
```javascript
const wifiConfig = 'WIFI:T:WPA;S:MyNetwork;P:password123;;';
const response = await fetch('/api/qr/generate-data-url', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: wifiConfig })
});
```

## 📱 QR Code Types Supported

- **URLs**: `https://example.com`
- **Email**: `mailto:user@example.com`
- **Phone**: `tel:+1234567890`
- **SMS**: `SMS:+1234567890:Hello World`
- **WiFi**: `WIFI:T:WPA;S:NetworkName;P:Password;;`
- **Plain Text**: Any custom text
- **Contact Cards**: vCard format
- **Geographic Coordinates**: `geo:lat,lon`

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

### QR Code Options
- `width`: Image size in pixels (default: 256)
- `color.dark`: Foreground color (default: #000000)
- `color.light`: Background color (default: #FFFFFF)
- `margin`: Border margin (default: 1)
- `quality`: Image quality 0-1 (default: 0.92)

## 🎯 Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Generate QR code
- **Escape**: Clear all fields
- **Tab**: Navigate between form fields

## 🚀 Deployment

### Using PM2
```bash
npm install -g pm2
pm2 start src/server.js --name qr-generator
pm2 startup
pm2 save
```

### Using Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Setup
```bash
# Production
NODE_ENV=production npm start

# Custom port
PORT=8080 npm start
```

## 📊 Performance

- **Fast Generation**: QR codes generated in milliseconds
- **Caching**: Browser caching for generated images
- **Compression**: Optimized image compression
- **Memory Efficient**: Stream-based processing

## 🔒 Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Text length and content validation
- **Error Handling**: Graceful error responses

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Change port
   PORT=3001 npm start
   ```

2. **QR code too large**
   - Reduce text length (max 2000 characters)
   - Lower image size

3. **Generation fails**
   - Check text content
   - Verify network connection
   - Check server logs

### Debug Mode
```bash
DEBUG=* npm start
```

## 📈 Future Enhancements

- [ ] Batch QR code generation
- [ ] QR code scanning functionality
- [ ] User authentication
- [ ] QR code analytics
- [ ] Custom logo embedding
- [ ] API rate limiting
- [ ] Database integration
- [ ] QR code templates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [qrcode](https://github.com/soldair/node-qrcode) - QR code generation library
- [Express.js](https://expressjs.com/) - Web framework
- [Font Awesome](https://fontawesome.com/) - Icons

## 📞 Support

For support, questions, or feature requests:
- Create an issue on GitHub
- Contact: [your-email@example.com]

---

**Made with ❤️ using Node.js and Express**
