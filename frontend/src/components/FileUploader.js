import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import './FileUploader.css';

const FileUploader = () => {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      let endpoint = '';
      const fileType = file.type;
      
      // Determine endpoint based on file type
      if (fileType.startsWith('image/')) {
        endpoint = '/api/pdf/convert-image';
      } else if (fileType.includes('document') || fileType.includes('text') || 
                 file.name.endsWith('.docx') || file.name.endsWith('.txt')) {
        endpoint = '/api/pdf/convert-document';
      } else {
        throw new Error('Unsupported file type');
      }

      const response = await axios.post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        responseType: 'blob',
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `converted_${file.name.split('.')[0]}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setMessage('✅ File converted and downloaded successfully!');
    } catch (error) {
      console.error('Error:', error);
      setMessage('❌ Error converting file. Please try again.');
    } finally {
      setUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.bmp'],
      'text/plain': ['.txt'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: false,
  });

  return (
    <div className="file-uploader">
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'active' : ''} ${uploading ? 'uploading' : ''}`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="upload-status">
            <div className="spinner"></div>
            <p>Converting your file...</p>
          </div>
        ) : (
          <div className="upload-content">
            <div className="upload-icon">📁</div>
            <h3>Drop your file here</h3>
            <p>
              Drag & drop your image or document, or{' '}
              <span className="browse-link">browse</span>
            </p>
            <div className="supported-formats">
              <strong>Supported formats:</strong>
              <br />
              Images: PNG, JPG, JPEG, GIF, BMP
              <br />
              Documents: TXT, DOCX
            </div>
          </div>
        )}
      </div>
      {message && (
        <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default FileUploader;