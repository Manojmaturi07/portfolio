import PDFDocument from 'pdfkit';
import fs from 'fs';

const doc = new PDFDocument({ margin: 50, size: 'A4' });
doc.pipe(fs.createWriteStream('public/resume.pdf'));

// Title
doc.fontSize(22).font('Helvetica-Bold').text('MATURI MANOJ KUMAR', { align: 'center' });
doc.fontSize(9.5).font('Helvetica').text('2300030416cseh1@gmail.com  |  +91 88974 48963  |  LinkedIn  |  Machilipatnam, India', { align: 'center' });
doc.moveDown(1.2);

// Helper for section header
function addSectionHeader(title) {
  doc.moveDown(0.4);
  doc.fontSize(11).font('Helvetica-Bold').text(title.toUpperCase());
  doc.moveTo(50, doc.y + 2).lineTo(doc.page.width - 50, doc.y + 2).strokeColor('#cbd5e1').lineWidth(1).stroke();
  doc.moveDown(0.6);
}

// Summary
addSectionHeader('Summary');
doc.fontSize(9.5).font('Helvetica').text('Dedicated and hardworking individual passionate about software development, problem-solving, and continuous learning. Strong interest in building scalable applications and improving technical skills with a disciplined and integrity-driven approach.', { align: 'justify', lineGap: 2 });
doc.moveDown(0.8);

// Education
addSectionHeader('Education');

// KL University
let y = doc.y;
doc.fontSize(10).font('Helvetica-Bold').text('B.Tech in Computer Science, KL University', 50, y);
doc.fontSize(9.5).font('Helvetica-Oblique').text('Vijayawada, India  --  GPA: 9.0/10.0', 50, y + 14);
doc.fontSize(9.5).font('Helvetica').text('2023 - 2027', 50, y, { align: 'right', width: doc.page.width - 100 });
doc.moveDown(2.2);

// Star Junior College
y = doc.y;
doc.fontSize(10).font('Helvetica-Bold').text('Intermediate, Star Junior College', 50, y);
doc.fontSize(9.5).font('Helvetica-Oblique').text('Machilipatnam, India  --  Score: 955/1000', 50, y + 14);
doc.fontSize(9.5).font('Helvetica').text('2021 - 2023', 50, y, { align: 'right', width: doc.page.width - 100 });
doc.moveDown(2.2);

// School
y = doc.y;
doc.fontSize(10).font('Helvetica-Bold').text('Dr. KKR Gowtham School', 50, y);
doc.fontSize(9.5).font('Helvetica-Oblique').text('Machilipatnam, India', 50, y + 14);
doc.fontSize(9.5).font('Helvetica').text('2020 - 2021', 50, y, { align: 'right', width: doc.page.width - 100 });
doc.moveDown(2.2);

// Projects
addSectionHeader('Projects');

// Project 1
y = doc.y;
doc.fontSize(10).font('Helvetica-Bold').text('Home Services Booking App', 50, y);
doc.fontSize(9.5).font('Helvetica').text('2025', 50, y, { align: 'right', width: doc.page.width - 100 });
doc.fontSize(9.5).font('Helvetica').text('• Built an online platform for booking home services with time scheduling.', 60, y + 14);
doc.fontSize(9.5).font('Helvetica').text('• Technologies Used: React, Spring Boot', 60, y + 26);
doc.moveDown(2.8);

// Project 2
y = doc.y;
doc.fontSize(10).font('Helvetica-Bold').text('Healthcare Appointment System', 50, y);
doc.fontSize(9.5).font('Helvetica').text('2025', 50, y, { align: 'right', width: doc.page.width - 100 });
doc.fontSize(9.5).font('Helvetica').text('• Developed a system for booking medical appointments with real-time availability.', 60, y + 14);
doc.fontSize(9.5).font('Helvetica').text('• Enabled schedule management for doctors and administrators.', 60, y + 26);
doc.fontSize(9.5).font('Helvetica').text('• Technologies Used: React, Spring Boot', 60, y + 38);
doc.moveDown(3.8);

// Project 3
y = doc.y;
doc.fontSize(10).font('Helvetica-Bold').text('IoT Distance Measurement System', 50, y);
doc.fontSize(9.5).font('Helvetica').text('2023', 50, y, { align: 'right', width: doc.page.width - 100 });
doc.fontSize(9.5).font('Helvetica').text('• Created a distance measurement system using IoT concepts and sensors.', 60, y + 14);
doc.moveDown(2.4);

// Technical Skills
addSectionHeader('Technical Skills');
doc.fontSize(9.5).font('Helvetica-Bold').text('Languages: ', 50, doc.y, { continued: true }).font('Helvetica').text('C, Java, SQL');
doc.fontSize(9.5).font('Helvetica-Bold').text('Frameworks: ', 50, doc.y, { continued: true }).font('Helvetica').text('Spring Boot');
doc.fontSize(9.5).font('Helvetica-Bold').text('Core Concepts: ', 50, doc.y, { continued: true }).font('Helvetica').text('Data Structures and Algorithms');
doc.fontSize(9.5).font('Helvetica-Bold').text('Web Technologies: ', 50, doc.y, { continued: true }).font('Helvetica').text('HTML, CSS, React');
doc.fontSize(9.5).font('Helvetica-Bold').text('Tools: ', 50, doc.y, { continued: true }).font('Helvetica').text('GitHub, Docker, Jenkins');
doc.moveDown(0.8);

// Certifications
addSectionHeader('Certifications');
doc.fontSize(9.5).font('Helvetica').text('• ServiceNow Certified System Administrator (CSA)', 50);
doc.fontSize(9.5).font('Helvetica').text('• Advanced Automation Professional – Automation Anywhere', 50);
doc.fontSize(9.5).font('Helvetica').text('• Salesforce AI Associate', 50);
doc.fontSize(9.5).font('Helvetica').text('• Microsoft Azure Fundamentals (AZ-900)', 50);
doc.moveDown(0.8);

// Languages
addSectionHeader('Languages');
doc.fontSize(9.5).font('Helvetica').text('English (Proficient), Hindi (Proficient), Telugu (Native)', 50);
doc.moveDown(0.8);

// Interests
addSectionHeader('Interests');
doc.fontSize(9.5).font('Helvetica').text('Reading, Current Affairs, Chess', 50);

doc.end();
