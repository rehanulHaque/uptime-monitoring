import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendMail(data: {to: string, url: string}) {
    await transporter.sendMail({
    from: `"Website Monitoring Service" <From Website Monitoring Service>`,
    to: data.to,
    subject: 'Alert website is down',
    text: `Your website is down go check it or fix it url: ${data.url}`,
    html: `Your website is down go check it or fix it url: ${data.url}`
  });
}
