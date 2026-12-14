// MOCKING THIRD-PARTY MAILER SDK
export class MailSDK {
  sendMail({ to, subject, body }) {
    console.log(`[MailSDK] mail -> ${to} | ${subject} | ${body}`);
    return { accepted: [to], messageId: `mail-${Date.now()}` };
  }
}
