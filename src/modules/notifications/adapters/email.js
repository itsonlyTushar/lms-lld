import { MailSDK } from "./mailerSdk.js";

// WRAPPING MAILSDK INTO A COMMON SEND INTERFACE
export class EmailAdapter {
  constructor(sdk = new MailSDK()) {
    this.sdk = sdk;
  }

  send(to, title, message) {
    return this.sdk.sendMail({ to, subject: title, body: message });
  }
}
