export interface FaqItem {
  question: string;
  answer: string;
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
      "From our Download page: /get. The app is free and the installer is signed.",
  },
];
