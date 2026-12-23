type Props = {
  name: string;
  studentId: string;
  route: string;
  pickupSlot: string;
  months: number;
  onApplyAgain: () => void;
};

export default function PassCard({
  name,
  studentId,
  route,
  pickupSlot,
  months,
  onApplyAgain,
}: Props) {
  const totalFare = 1500 * months;

  return (
    <section className="w-full max-w-xl rounded-lg border-t-4 border-green-600 bg-white p-7 shadow-md">
      <p className="text-sm font-semibold text-green-700">Application successful</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Transport Pass Details</h1>
      <p className="mt-2 text-sm text-slate-600">Your application has been submitted.</p>

      <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        <div className="flex justify-between gap-4 py-3 text-sm">
          <span className="text-slate-500">Full name</span>
          <strong className="text-right text-slate-800">{name}</strong>
        </div>
        <div className="flex justify-between gap-4 py-3 text-sm">
          <span className="text-slate-500">Student ID</span>
          <strong className="text-right text-slate-800">{studentId}</strong>
        </div>
        <div className="flex justify-between gap-4 py-3 text-sm">
          <span className="text-slate-500">Route</span>
          <strong className="text-right text-slate-800">{route}</strong>
        </div>
        <div className="flex justify-between gap-4 py-3 text-sm">
          <span className="text-slate-500">Pickup slot</span>
          <strong className="text-right text-slate-800">{pickupSlot}</strong>
        </div>
        <div className="flex justify-between gap-4 py-3 text-sm">
          <span className="text-slate-500">Months</span>
          <strong className="text-right text-slate-800">{months}</strong>
        </div>
      </div>

      <p className="mt-6 text-lg font-bold text-slate-900">
        Total fare payable: {totalFare.toLocaleString("en-BD")} Tk
      </p>

      <button
        type="button"
        onClick={onApplyAgain}
        className="mt-6 w-full rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </section>
  );
}