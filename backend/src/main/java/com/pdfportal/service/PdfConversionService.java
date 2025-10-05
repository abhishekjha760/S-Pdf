package com.pdfportal.service;

import com.itextpdf.io.image.ImageDataFactory;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Image;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

@Service
public class PdfConversionService {

    public byte[] convertImageToPdf(MultipartFile imageFile) throws IOException {
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(outputStream);
        PdfDocument pdfDocument = new PdfDocument(writer);
        Document document = new Document(pdfDocument);

        try {
            // Create image from uploaded file
            Image image = new Image(ImageDataFactory.create(imageFile.getBytes()));
            
            // Scale image to fit page
            image.setAutoScale(true);
            
            // Add image to PDF
            document.add(image);
            
        } finally {
            document.close();
        }

        return outputStream.toByteArray();
    }

    public byte[] convertDocumentToPdf(MultipartFile documentFile) throws IOException {
        String fileName = documentFile.getOriginalFilename();
        
        if (fileName != null && fileName.toLowerCase().endsWith(".docx")) {
            return convertDocxToPdf(documentFile);
        } else if (fileName != null && fileName.toLowerCase().endsWith(".txt")) {
            return convertTextToPdf(documentFile);
        } else {
            throw new IllegalArgumentException("Unsupported document format");
        }
    }

    private byte[] convertDocxToPdf(MultipartFile docxFile) throws IOException {
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(outputStream);
        PdfDocument pdfDocument = new PdfDocument(writer);
        Document document = new Document(pdfDocument);

        try (XWPFDocument docx = new XWPFDocument(docxFile.getInputStream())) {
            List<XWPFParagraph> paragraphs = docx.getParagraphs();
            
            for (XWPFParagraph paragraph : paragraphs) {
                String text = paragraph.getText();
                if (text != null && !text.trim().isEmpty()) {
                    document.add(new com.itextpdf.layout.element.Paragraph(text));
                }
            }
        } finally {
            document.close();
        }

        return outputStream.toByteArray();
    }

    private byte[] convertTextToPdf(MultipartFile textFile) throws IOException {
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(outputStream);
        PdfDocument pdfDocument = new PdfDocument(writer);
        Document document = new Document(pdfDocument);

        try {
            String content = new String(textFile.getBytes());
            document.add(new com.itextpdf.layout.element.Paragraph(content));
        } finally {
            document.close();
        }

        return outputStream.toByteArray();
    }
}