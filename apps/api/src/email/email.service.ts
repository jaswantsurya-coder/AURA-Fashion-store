import { Injectable } from "@nestjs/common";
import { Resend } from "resend";

@Injectable()
export class EmailService {
  private resend = new Resend(process.env.RESEND_API_KEY);

  async sendOrderConfirmation(email: string, name: string, orderId: string, total: number) {
    if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return;

    await this.resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `Order Confirmed #${orderId}`,
      html: `
        <h1>Order Confirmed</h1>
        <p>Hi ${name},</p>
        <p>Your order <strong>#${orderId}</strong> has been confirmed.</p>
        <p>Total: <strong>$${total.toFixed(2)}</strong></p>
      `
    });
  }
}
