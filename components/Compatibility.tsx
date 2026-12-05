import { MonitorSmartphone } from "lucide-react";

export default function Compatibility() {
  return (
    <section className="bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-8">
        <MonitorSmartphone size={32} className="text-brand-cyan" />
        <p className="text-xl font-semibold text-white">
          Works with Android phones · iPhone · Windows 10 &amp; 11 (64-bit)
        </p>
      </div>
    </section>
  );
}
