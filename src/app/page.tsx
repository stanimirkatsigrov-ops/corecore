import { getPulses } from "@/lib/store";
import PulseFeed from "@/components/PulseFeed";

export const dynamic = "force-dynamic";

export default function Home() {
  const pulses = getPulses();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Pulse Feed</h1>
        <p className="text-gray-500 text-sm mt-1">
          Real-time team updates, questions, and milestones
        </p>
      </div>
      <PulseFeed initialPulses={pulses} />
    </div>
  );
}
