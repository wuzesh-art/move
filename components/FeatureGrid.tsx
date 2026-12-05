import {
  Smartphone,
  ArrowLeftRight,
  HardDriveDownload,
  FileText,
  CloudOff,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Android to iPhone",
    description:
      "Move chats across platforms, including WhatsApp Business.",
  },
  {
    icon: ArrowLeftRight,
    title: "iPhone to Android",
    description: "Restore everything to your new Android phone.",
  },
  {
    icon: HardDriveDownload,
    title: "Backup to Computer",
    description: "Save a full local backup on your PC, free.",
  },
  {
    icon: FileText,
    title: "Export HTML & PDF",
    description: "Readable chat archives for records and evidence.",
  },
  {
    icon: CloudOff,
    title: "No Cloud, No Reset",
    description:
      "Direct device-to-device transfer. No Google Drive or iCloud needed.",
  },
  {
    icon: BadgeCheck,
    title: "Free, No Account",
    description: "No sign-up, no watermark, no catches.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8">
        <h2 className="text-center text-3xl font-bold text-ink">
          Everything you need to switch phones
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-line bg-white p-8 shadow-sm transition-transform hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-brand-blue">
                <feature.icon size={24} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-base text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
