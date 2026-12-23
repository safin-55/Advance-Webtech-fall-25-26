type Props = {
  label: string;
  error?: string;
  touched?: boolean;
  children: React.ReactNode;
};

export default function FormField({ label, error, touched, children }: Props) {
  return (
    <div className="min-w-0">
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {touched && error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}