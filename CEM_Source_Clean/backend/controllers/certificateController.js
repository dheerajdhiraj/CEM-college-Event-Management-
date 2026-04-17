const PDFDocument = require('pdfkit');
const Registration = require('../models/Registration');

// @desc    Generate and download certificate for a specific event
// @route   GET /api/certificates/:regId
// @access  Private (Student who attended)
const generateCertificate = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.regId)
      .populate('student', 'name')
      .populate('event', 'title date venue organizer');

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    // Ensure only the owner can download it (or an Admin)
    if (registration.student._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized to view this certificate' });
    }

    // Ensure they actually attended
    if (registration.attendance !== true) {
      return res.status(400).json({ message: 'Attendance required to generate certificate' });
    }

    // Create PDF
    const doc = new PDFDocument({
      layout: 'landscape',
      size: 'A4',
    });

    // Set response headers to trigger download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Certificate_${registration.event.title.replace(/\s+/g, '_')}.pdf`);

    // Pipe directly to response
    doc.pipe(res);

    // Border
    doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).stroke();

    // Content
    doc.font('Helvetica-Bold').fontSize(40).text('CERTIFICATE OF ATTENDANCE', { align: 'center', margin: 50 });
    doc.moveDown(1);
    
    doc.font('Helvetica').fontSize(20).text('This is to certify that', { align: 'center' });
    doc.moveDown(0.5);
    
    doc.font('Helvetica-Bold').fontSize(30).fillColor('#4f46e5').text(registration.student.name, { align: 'center' });
    doc.moveDown(0.5);
    
    doc.font('Helvetica').fontSize(20).fillColor('black').text('has successfully attended the event', { align: 'center' });
    doc.moveDown(0.5);
    
    doc.font('Helvetica-Bold').fontSize(25).fillColor('#1e293b').text(registration.event.title, { align: 'center' });
    doc.moveDown(1);
    
    doc.font('Helvetica').fontSize(16).fillColor('black').text(`Held on ${new Date(registration.event.date).toLocaleDateString()} at ${registration.event.venue}`, { align: 'center' });
    
    // Finalize PDF file
    doc.end();

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateCertificate };
