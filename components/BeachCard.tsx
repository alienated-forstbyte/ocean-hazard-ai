type BeachCardProps = {
  name: string;
  score: number;
  risk: string;
};

export default function BeachCard({
  name,
  score,
  risk,
}: BeachCardProps) {
  const scoreColor =
    score >= 80
      ? "text-green-600"
      : score >= 60
      ? "text-yellow-600"
      : "text-red-600";

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h2 className="text-2xl font-semibold">
        {name}
      </h2>

      <p className={`text-5xl font-bold mt-4 ${scoreColor}`}>
        {score}
      </p>

      <p className="mt-2 text-lg">
        {risk}
      </p>
    </div>
  );
}