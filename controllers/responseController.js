import Response from "../models/Response.js";
import { sendEmail } from "../utils/sendEmail.js";

export const saveResponse = async (req, res) => {
  try {
    const { message } = req.body;

    // Save accepted response
    await Response.create({
      action: "accepted",
      message: message || "",
    });

    const emailSubject = "Himanshi's Message";
    const emailMessage = `

💌 Himanshi's Message:

${message || "No message"}

------------------------
Status : ACCEPTED
    `;

    // Send email in background
    sendEmail(emailMessage, emailSubject)
      .then(() => {
        console.log("✅ Email sent successfully");
      })
      .catch((err) => {
        console.log("❌ Email failed:", err.message);
      });

    return res.status(200).json({
      success: true,
      message: "Response saved successfully",
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const getResponses = async (req, res) => {
  try {
    const responses = await Response.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      responses,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};