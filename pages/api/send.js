import { EmailTemplate } from "src/components";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const Send = async (req, res) => {
  try {
    const data = await resend.emails.send({
      from: "Kerrigan Production <onboarding@resend.dev>",
      to: ["anotherdreamprod@gmail.com"],
      subject: "[Client message]",
      react: EmailTemplate({
        firstName: req.body.userName || "empty",
        email: req.body.userEmail || "empty",
        phone: req.body.userPhone || "empty",
        eventDate: req.body.eventDate || "empty",
        message: req.body.userMessage || "empty",
      }),
    });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json(error);
  }
};

export default Send;
