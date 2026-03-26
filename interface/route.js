const express = require("express");
const router = express.Router();
const transporter = require("./config");

// POST /api/enquiry
router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      date,
      interest,
      destination,
      message,
    } = req.body;

    // Basic validation
    if (!name || !email || !phone) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    // Email to YOU
    const adminMail = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Tripora Enquiry",
      html: `
        <h2>New Booking Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Interest:</strong> ${interest}</p>
        <p><strong>Destination:</strong> ${destination}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    };

    // Confirmation email to USER
    const userMail = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Tripora Enquiry Received ✨",
      html: `
        <h2>Thank you for choosing Tripora</h2>
        <p>Hi ${name},</p>
        <p>We’ve received your enquiry and our travel expert will contact you shortly.</p>
        <p>✨ Your journey begins soon.</p>
      `,
    };

    await transporter.sendMail(adminMail);
    await transporter.sendMail(userMail);

    res.status(200).json({ message: "Enquiry sent successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;