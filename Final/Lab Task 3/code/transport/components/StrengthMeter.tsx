import { passwordLevel } from "../validate";

type Props = {
  password: string;
};

export default function StrengthMeter({ password }: Props) {
  const level = passwordLevel(password);

  let barWidth = "w-1/3";
  let barColor = "bg-red-500";
  let label = "Weak";

  if (level === "medium") {
    barWidth = "w-2/3";
    barColor = "bg-yellow-400";
    label = "Medium";
  }

  if (level === "strong") {
    barWidth = "w-full";
    barColor = "bg-green-500";
    label = "Strong";
  }

  if (!password) {
    return (
      <div className="mt-2">
        <div className="h-1.5 rounded-full bg-slate-200" />
        <p className="mt-1 text-xs text-slate-500">Password strength</p>
      </div>
    );
  }

  return (
    <div className="mt-2">
      <div className="h-1.5 rounded-full bg-slate-200">
        <div className={`h-1.5 rounded-full ${barWidth} ${barColor}`} />
      </div>
      <p className="mt-1 text-xs text-slate-500">Password strength: {label}</p>
    </div>
  );
}