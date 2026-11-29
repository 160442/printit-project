import type { Dictionary } from './ar'

export const en: Dictionary = {
  meta: {
    title: 'Print it — 3D Printed Spare Parts',
  },
  errors: {
    tooManyRequests: 'Too many attempts, please try again shortly',
  },
  errorBoundary: {
    title: 'Something went wrong',
    desc: 'Please reload the page to continue.',
    reload: 'Reload page',
  },
  theme: {
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  language: {
    switchLabel: 'التبديل إلى العربية',
    buttonText: 'عربي',
  },
  nav: {
    brandAria: 'Print it — Home',
    home: 'Home',
    howItWorks: 'How it works',
    help: 'Help',
    login: 'Log in',
    register: 'Sign up',
    logout: 'Log out',
    welcome: 'Hi,',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  home: {
    hero: {
      line1: 'A part is missing?',
      line2: 'Your things’ life',
      line3: 'is not over.',
      desc: 'Instead of throwing away a whole device over one broken piece, we 3D-print the part with engineering-grade precision so your things work again.',
      ctaRegister: 'Create your account',
      ctaHelp: 'Need help?',
      ctaSteps: 'How it works',
      tags: ['Precise design', 'Durable print', 'Ready to fit'],
      visualCaption: 'Drag to rotate the printer',
      visualPrecision: '0.1 mm precision',
      viewport: {
        resetView: 'Reset view angle',
        recoverTitle: 'Restoring the 3D view',
        recoverHint: 'Reload the page if the view does not appear',
      },
    },
    trust: [
      { title: 'Built to last', desc: 'Durable engineering materials' },
      { title: 'Exact sizing', desc: 'Precision down to 0.1 mm' },
      { title: 'Checked before printing', desc: 'Free engineering review' },
      { title: 'Made to order', desc: 'Designed around your need' },
    ],
    steps: {
      title: 'Three steps to your part',
      subtitle: 'From a photo to a part that is ready to fit',
      items: [
        {
          title: 'Photograph the part',
          desc: 'Send us a photo of the broken part or its dimensions, plus the device name.',
        },
        {
          title: 'We model it',
          desc: 'Our team turns your photo into a print-ready 3D model.',
        },
        {
          title: 'Receive it ready',
          desc: 'We print it in a material suited to its use and deliver it to your door.',
        },
      ],
    },
    banner: {
      title: 'Can’t find what you need?',
      desc: 'Tell us about the part you need and we will guide you to the next step.',
      cta: 'Contact support',
    },
  },
  footer: {
    tagline: 'Missing a part? Print it instead of buying a new device.',
    rights: 'All rights reserved',
  },
  auth: {
    backToHome: 'Back to home',
    login: {
      panelHeadline: 'Welcome back to',
      panelHighlight: 'the engineering print platform',
      panelDesc:
        'Log in to follow your print status, review dimensions and reorder previous designs.',
      cardTitle: 'Log in',
      cardDesc: 'Enter your email and password to access your account',
      submit: 'Log in',
      submitting: 'Logging in...',
      verifiedNotice: 'Your account is verified, log in now.',
      invalidCredentials: 'Incorrect email or password',
      noAccount: 'Don’t have an account yet?',
      createAccountLink: 'Create an account',
      genericError: 'Could not log in, please try again',
    },
    register: {
      panelHeadline: 'Create your account and start',
      panelHighlight: 'printing your custom parts',
      panelDesc:
        'Get a free engineering review of your request and save your device sizes for faster orders.',
      cardTitle: 'Create an account',
      cardDesc: 'Create your account to follow your print orders and designs',
      submit: 'Create account and send verification code',
      submitting: 'Sending verification code...',
      hasAccount: 'Already have an account?',
      loginLink: 'Log in',
      emailTaken: 'This email is already registered',
      genericError: 'Could not create the account, please try again',
    },
    panelTags: ['0.1 mm precision', 'Industrial materials', 'Direct shipping'],
    fields: {
      name: 'Full name',
      namePlaceholder: 'e.g. Sara Almansour',
      email: 'Email',
      emailPlaceholder: 'name@example.com',
      password: 'Password',
      phone: 'Phone number',
      phonePlaceholder: '+963912345678',
      passwordPlaceholder: '8+ chars, upper, number, symbol',
      confirmPassword: 'Confirm password',
      confirmPasswordPlaceholder: 'Re-enter your password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    validation: {
      nameMin: 'Please enter your full name (2 characters minimum)',
      emailRequired: 'Email is required',
      emailInvalid: 'Please enter a valid email',
      phoneInvalid: 'Please enter a valid phone number',
      passwordRequired: 'Password is required',
      passwordWeak: 'Use 8+ characters with an uppercase letter, a lowercase letter, a number and a symbol',
      passwordMax: 'Password is too long',
      confirmRequired: 'Please confirm your password',
      passwordMismatch: 'Passwords do not match',
      otpRequired: 'Please enter the 6-digit verification code',
    },
    otp: {
      title: 'Verify your code',
      subtitle: 'Enter the 6-digit code sent to:',
      digitLabel: 'Digit',
      demoLabel: 'Demo code:',
      demoFill: 'Autofill',
      verify: 'Verify and continue',
      verifying: 'Verifying...',
      resend: 'Resend code',
      resendIn: 'Resend in',
      seconds: 's',
      resent: 'A new verification code has been sent',
      editDetails: 'Edit details',
      invalid: 'The verification code is incorrect or expired',
      alreadyVerified: 'This email is already verified, log in',
      genericError: 'Could not verify the code, please try again',
    },
  },
  help: {
    title: 'We’re with you until the part fits.',
    topics: [
      { title: 'Before you send' },
      { title: 'Sizes & materials' },
      { title: 'Orders & payment' },
      { title: 'Delivery & tracking' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        question: 'Is one photo enough?',
        answer:
          'We recommend at least two clear photos of the part with a ruler beside it, plus a photo of where it fits. The clearer the photos, the more accurate the model.',
      },
      {
        question: 'What if I don’t know the size?',
        answer:
          'No problem. Send what you know — any dimensions, or the device name and model — and our team will help you take the right measurements before printing.',
      },
      {
        question: 'Will the part handle heat and pressure?',
        answer:
          'It depends on the material, the design and how it is used. We suggest a suitable material such as PETG, ASA or PA12 for the heat and load, and warn you if the use is not suitable.',
      },
      {
        question: 'What if the part doesn’t fit after delivery?',
        answer:
          'Contact us with a photo of the problem and your order number. We will review the measurements with you and reprint after adjusting if the fault is on our side.',
      },
      {
        question: 'How do I track my order?',
        answer:
          'In your account you will find the status of each order, from engineering review to delivery, and you can message us with your order number at any time.',
      },
    ],
    form: {
      title: 'Didn’t find your answer?',
      desc: 'Send us the details of your question. If it is about a part, add the order number for a faster reply.',
      topicLabel: 'Subject',
      topicPlaceholder: 'Choose a subject',
      topics: {
        sizing: 'Help with sizes',
        materials: 'Materials & durability',
        order: 'Orders & payment',
        delivery: 'Delivery & tracking',
        other: 'Other',
      },
      orderLabel: 'Order number (optional)',
      orderPlaceholder: 'e.g. PR-10243',
      messageLabel: 'Your message',
      messagePlaceholder: 'Write your question or describe the problem here...',
      submit: 'Send message',
      submitting: 'Sending...',
      successTitle: 'We got your message',
      successDesc: 'We will reply as soon as possible. Reference number:',
      sendAnother: 'Send another message',
      genericError: 'Could not send the message, please try again',
      validation: {
        topicRequired: 'Choose a subject',
        messageMin: 'Write a message of at least 10 characters',
      },
    },
  },
}