import nodemailer from "nodemailer";
import { env } from "../config/env";
type ContactEmail = { name: string; email: string; projectType?: string; budget?: string; message: string };
export async function sendContactNotification(input: ContactEmail): Promise<boolean> {
  if (!(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD && env.MAIL_FROM && env.NOTIFICATION_EMAIL)) return false;
  const transporter = nodemailer.createTransport({ host: env.SMTP_HOST, port: env.SMTP_PORT, secure: env.SMTP_SECURE === "true", auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } });
  await transporter.sendMail({ from: env.MAIL_FROM, to: env.NOTIFICATION_EMAIL, replyTo: input.email, subject: `New DevStak inquiry from ${input.name}`, text: `Name: ${input.name}\nEmail: ${input.email}\nProject: ${input.projectType || "Not specified"}\nBudget: ${input.budget || "Not specified"}\n\n${input.message}`, html: `<h2>New portfolio inquiry</h2><p><b>Name:</b> ${escapeHtml(input.name)}</p><p><b>Email:</b> ${escapeHtml(input.email)}</p><p><b>Project:</b> ${escapeHtml(input.projectType || "Not specified")}</p><p><b>Budget:</b> ${escapeHtml(input.budget || "Not specified")}</p><p>${escapeHtml(input.message).replace(/\n/g, "<br>")}</p>` });
  return true;
}
function escapeHtml(value: string): string { return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] || char); }
