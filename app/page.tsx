import BeachCard from "@/components/BeachCard";
import { beaches } from "@/lib/beaches";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-3">
          BeachSafe Vizag
        </h1>

        <p className="text-slate-600 mb-10 text-lg">
          Find the safest beaches in Vizag today.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {beaches.map((beach) => (
            <BeachCard
              key={beach.id}
              name={beach.name}
              score={beach.score}
              risk={beach.risk}
            />
          ))}
        </div>
      </div>
    </main>
  );
}