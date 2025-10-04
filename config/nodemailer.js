import nodemailer from "nodemailer";

import { EMAIL_PASSWORD } from "./env.js";

export const accountEmail = "rakshitpoonia2004@gmail.com";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rakshitpoonia2004@gmail.com",
    pass: EMAIL_PASSWORD,
  },
});

export default transporter;
