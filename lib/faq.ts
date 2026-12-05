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
      "Most Android phones running Android 8 or later and iPhones running iOS 15 or later. Windows 10/11 (64-bit) is required on the PC.",
  },
  {
    question: "Where can I download it?",
    answer:
      "From our Download page: /get. The app is free; the installer is not code-signed yet, so Windows SmartScreen may show a warning on first run — this is normal for a small indie developer.",
    link: { href: "/get", text: "/get" },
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
];
