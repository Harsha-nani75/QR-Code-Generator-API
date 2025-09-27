// DOM Elements
const qrTextInput = document.getElementById('qr-text');
const qrSizeSelect = document.getElementById('qr-size');
const qrColorInput = document.getElementById('qr-color');
const qrBgColorInput = document.getElementById('qr-bg-color');
const qrMarginSelect = document.getElementById('qr-margin');
const generateBtn = document.getElementById('generate-btn');
const clearBtn = document.getElementById('clear-btn');
const qrDisplay = document.getElementById('qr-display');
const downloadSection = document.getElementById('download-section');
const downloadPngBtn = document.getElementById('download-png');
const downloadSvgBtn = document.getElementById('download-svg');
const loadingOverlay = document.getElementById('loading-overlay');
const exampleBtns = document.querySelectorAll('.example-btn');

// State
let currentQRDataURL = '';
let currentText = '';

// Event Listeners
generateBtn.addEventListener('click', generateQRCode);
clearBtn.addEventListener('click', clearAll);
qrTextInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        generateQRCode();
    }
});

// Example buttons
exampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-text');
        qrTextInput.value = text;
        generateQRCode();
    });
});

// Download buttons
downloadPngBtn.addEventListener('click', downloadPNG);
downloadSvgBtn.addEventListener('click', downloadSVG);

// Generate QR Code function
async function generateQRCode() {
    const text = qrTextInput.value.trim();
    
    if (!text) {
        showMessage('Please enter some text to generate a QR code.', 'error');
        return;
    }

    if (text.length > 2000) {
        showMessage('Text is too long. Please keep it under 2000 characters.', 'error');
        return;
    }

    showLoading(true);
    
    try {
        const options = {
            width: parseInt(qrSizeSelect.value),
            color: {
                dark: qrColorInput.value,
                light: qrBgColorInput.value
            },
            margin: parseInt(qrMarginSelect.value)
        };

        const response = await fetch('/api/qr/generate-data-url', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text, options })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to generate QR code');
        }

        const data = await response.json();
        displayQRCode(data.dataURL);
        currentQRDataURL = data.dataURL;
        currentText = text;
        
        showMessage('QR Code generated successfully!', 'success');
        
    } catch (error) {
        console.error('Error generating QR code:', error);
        showMessage(`Error: ${error.message}`, 'error');
    } finally {
        showLoading(false);
    }
}

// Display QR Code
function displayQRCode(dataURL) {
    // Remove existing QR code
    const existingImg = qrDisplay.querySelector('img');
    if (existingImg) {
        existingImg.remove();
    }

    // Create new image element
    const img = document.createElement('img');
    img.src = dataURL;
    img.alt = 'Generated QR Code';
    img.style.maxWidth = '100%';
    img.style.maxHeight = '100%';
    
    // Add to display
    qrDisplay.appendChild(img);
    qrDisplay.classList.add('has-qr');
    
    // Show download buttons
    downloadSection.style.display = 'flex';
}

// Clear all function
function clearAll() {
    qrTextInput.value = '';
    qrDisplay.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-qrcode"></i>
            <p>Your QR code will appear here</p>
        </div>
    `;
    qrDisplay.classList.remove('has-qr');
    downloadSection.style.display = 'none';
    currentQRDataURL = '';
    currentText = '';
    
    // Reset options to default
    qrSizeSelect.value = '256';
    qrColorInput.value = '#000000';
    qrBgColorInput.value = '#ffffff';
    qrMarginSelect.value = '1';
    
    hideMessages();
}

// Download PNG function
function downloadPNG() {
    if (!currentQRDataURL) {
        showMessage('No QR code to download.', 'error');
        return;
    }

    try {
        const link = document.createElement('a');
        link.download = `qr-code-${Date.now()}.png`;
        link.href = currentQRDataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showMessage('PNG downloaded successfully!', 'success');
    } catch (error) {
        console.error('Error downloading PNG:', error);
        showMessage('Error downloading PNG file.', 'error');
    }
}

// Download SVG function
async function downloadSVG() {
    if (!currentText) {
        showMessage('No QR code to download.', 'error');
        return;
    }

    try {
        const options = {
            width: parseInt(qrSizeSelect.value),
            color: {
                dark: qrColorInput.value,
                light: qrBgColorInput.value
            },
            margin: parseInt(qrMarginSelect.value)
        };

        const response = await fetch('/api/qr/generate-svg', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: currentText, options })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to generate SVG');
        }

        const svgContent = await response.text();
        
        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.download = `qr-code-${Date.now()}.svg`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        showMessage('SVG downloaded successfully!', 'success');
        
    } catch (error) {
        console.error('Error downloading SVG:', error);
        showMessage(`Error downloading SVG: ${error.message}`, 'error');
    }
}

// Loading overlay functions
function showLoading(show) {
    loadingOverlay.style.display = show ? 'flex' : 'none';
}

// Message functions
function showMessage(message, type) {
    hideMessages();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        ${message}
    `;
    
    const inputSection = document.querySelector('.input-section');
    inputSection.appendChild(messageDiv);
    
    // Auto-hide success messages after 3 seconds
    if (type === 'success') {
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 3000);
    }
}

function hideMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => msg.remove());
}

// Utility functions
function validateInput(text) {
    if (!text || text.trim() === '') {
        return { valid: false, message: 'Please enter some text.' };
    }
    
    if (text.length > 2000) {
        return { valid: false, message: 'Text is too long. Please keep it under 2000 characters.' };
    }
    
    return { valid: true };
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to generate
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        generateQRCode();
    }
    
    // Escape to clear
    if (e.key === 'Escape') {
        clearAll();
    }
});

// Auto-resize textarea
qrTextInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Focus on text input
    qrTextInput.focus();
    
    // Add some helpful text
    qrTextInput.placeholder = 'Enter the text, URL, or data you want to encode...\n\nTip: Use Ctrl+Enter to generate quickly!';
    
    console.log('QR Code Generator initialized successfully!');
});
