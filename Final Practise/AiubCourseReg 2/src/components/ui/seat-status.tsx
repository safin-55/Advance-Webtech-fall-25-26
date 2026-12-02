import { MAX_SEATS } from "@/app/registration/data";

export function SeatStatus({ enrolled }: { enrolled: number }) {
  const left = MAX_SEATS - enrolled;
  const badgeClass = left === 0 ? "badge badge-full" : left <= 2 ? "badge badge-low" : "badge badge-ok";
  const label = left === 0 ? "FULL" : left === 1 ? "1 seat left" : `${left} seats left`;
  return (
    <span className="seat">
      <span style={{ color: "#6b7280", fontSize: ".85rem" }}>{enrolled}/{MAX_SEATS}</span>
      <span className={badgeClass}>{label}</span>
    </span>
  );
}
