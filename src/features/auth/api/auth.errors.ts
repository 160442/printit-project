export class InvalidOtpError extends Error {
  constructor() {
    super('Invalid verification code')
    this.name = 'InvalidOtpError'
  }
}
