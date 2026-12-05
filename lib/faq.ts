export interface FaqLink {
  href: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  link?: FaqLink;
}

export const faqs: FaqItem[] = [
  {
    question: "Is Toolsxsi Move really free?",
    answer:
      "Yes. The Windows app is completely free to download and use, with no account and no watermark.",
  },
  {
    question: "Does it support WhatsApp Business?",
    answer:
      "Yes. Business chats are transferred the same way as personal chats.",
  },
  {
    question: "Do I need to factory reset my iPhone?",
    answer:
      "No. Toolsxsi Move writes chats to an already-set-up iPhone, so you keep your apps and settings.",
  },
  {
    question: "Are my messages uploaded to your servers?",
    answer:
      "No. The transfer runs locally between your phones and your PC. Your chat data never leaves your devices.",
  },
  {
    question: "Which phones are supported?",
    answer:
      "Most Android phones running Android 8 or later, and iPhones on recent iOS versions. Windows 10/11 (64-bit) is required on the PC.",
  },
  {
    question: "Where can I download it?",
    answer:
      "From our Download page: /get. The app is free; the installer is not code-signed yet, so Windows SmartScreen may show a warning on first run — this is normal for a small indie developer.",
    link: { href: "/get", text: "/get" },
  },
  {
    question: "Will it merge with chats already on my new phone?",
    answer:
      "No. Migration replaces the WhatsApp data on the target phone rather than merging. If the new phone has chats worth keeping, export them with WhatsApp's built-in Export Chat before you start.",
  },
];

export const getFaqs: FaqItem[] = [
  {
    question: "Is Toolsxsi Move really free?",
    answer:
      "Yes. The Windows app is completely free to download and use, with no account and no watermark.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. There is no sign-up and no account. Download the installer and start transferring.",
  },
  {
    question: "Is the SmartScreen warning normal?",
    answer:
      "Yes. The installer is not code-signed yet, so Windows SmartScreen may show a warning on the first run. Click \"More info\" and then \"Run anyway\". This is normal for a small indie developer.",
  },
  {
    question: "Does it support WhatsApp Business?",
    answer:
      "Yes. Business chats are transferred the same way as personal chats.",
  },
  {
    question: "What do I need before transferring from Android to iPhone?",
    answer:
      "A recent local WhatsApp backup on the Android — the app checks it and walks you through refreshing it — plus the 64-digit backup key if your backup is end-to-end encrypted. Everything runs locally between your devices and your PC.",
  },
  {
    question: "What if the transfer is interrupted?",
    answer:
      "The app saves task progress and can resume: for iPhone-to-Android it reuses a valid iPhone backup; for Android-to-iPhone it continues the final phone-side steps once the restore is confirmed.",
  },
];
