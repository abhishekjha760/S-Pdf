# PDF Portal

A modern web application for converting images and documents to PDF format.

## Features

- 📸 **Image to PDF**: Convert PNG, JPG, JPEG, GIF, BMP images to PDF
- 📄 **Document to PDF**: Convert TXT and DOCX documents to PDF
- 🖱️ **Drag & Drop Interface**: Easy-to-use file upload with drag and drop
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ⚡ **Fast Processing**: Quick file conversion and download

## Technology Stack

### Backend
- **Spring Boot 3.2.0** - Java web framework
- **iText 7** - PDF generation library
- **Apache POI** - Document processing
- **Apache PDFBox** - PDF manipulation
- **Maven** - Dependency management

### Frontend
- **React 18** - Frontend framework
- **React Dropzone** - File upload component
- **Axios** - HTTP client
- **CSS3** - Modern styling with glassmorphism effects

## Project Structure

```
pdf-portal/
├── backend/                 # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/pdfportal/
│   │       ├── PdfPortalApplication.java
│   │       ├── controller/
│   │       │   └── PdfController.java
│   │       └── service/
│   │           └── PdfConversionService.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FileUploader.js
│   │   │   └── FileUploader.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- **Java 17** or higher
- **Node.js 16** or higher
- **Maven 3.6** or higher

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies and run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The frontend will open at `http://localhost:3000`

## API Endpoints

### Health Check
- **GET** `/api/pdf/health` - Check if the backend is running

### File Conversion
- **POST** `/api/pdf/convert-image` - Convert image files to PDF
- **POST** `/api/pdf/convert-document` - Convert document files to PDF

Both endpoints accept:
- **Content-Type**: `multipart/form-data`
- **Parameter**: `file` (the file to convert)
- **Response**: PDF file as binary data

## Supported File Formats

### Images
- PNG
- JPG/JPEG
- GIF
- BMP

### Documents
- TXT (Plain text)
- DOCX (Microsoft Word)

## Development

### Running in Development Mode

1. Start the backend:
   ```bash
   cd backend && mvn spring-boot:run
   ```

2. Start the frontend:
   ```bash
   cd frontend && npm start
   ```

3. Open `http://localhost:3000` in your browser

### Building for Production

#### Backend
```bash
cd backend
mvn clean package
java -jar target/pdf-portal-backend-0.0.1-SNAPSHOT.jar
```

#### Frontend
```bash
cd frontend
npm run build
```

## Configuration

### Backend Configuration (`application.properties`)
- `server.port=8080` - Server port
- `spring.servlet.multipart.max-file-size=50MB` - Maximum file size
- `spring.servlet.multipart.max-request-size=50MB` - Maximum request size

### Frontend Configuration
- Proxy configured to redirect API calls to `http://localhost:8080`
- CORS enabled for `http://localhost:3000`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Troubleshooting

### Common Issues

1. **CORS Error**: Make sure both frontend and backend are running on the correct ports
2. **File Upload Error**: Check that file size doesn't exceed 50MB limit
3. **Conversion Error**: Ensure the file format is supported

### Support

If you encounter any issues, please create an issue on the GitHub repository.