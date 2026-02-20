import axios from "axios"

const sendEmail = async ({ to, subject, text, html }) => {
  try {
    if (!to || !subject || (!text && !html)) {
      throw new Error("Missing required fields: to, subject, text/html");
    }

    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: "Support",
          email: process.env.BREVO_USER,
        },
        to: [{ email: to }],
        subject,
        textContent: text,
        htmlContent: html,
      },
      {
        headers: {
          "api-key": process.env.BREVO_PASS,
          "Content-Type": "application/json",
          accept: "application/json",
        },
        timeout: 10000, // optional safety
      }
    );

    console.log("✅ Brevo API email sent:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Brevo API email error:",
      error.response?.data || error.message
    );
    throw new Error("Email could not be sent");
  }
};

// module.exports = sendEmail;
export default sendEmail


