interface LaunchModalInfoFieldProps {
  label: string;
  children: React.ReactNode;
}

function LaunchModalInfoField({
  label,
  children,
}: LaunchModalInfoFieldProps) {
  return (
    <div>
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}
      </span>
      <div className="mt-1">{children}</div>
    </div>
  );
}

export default LaunchModalInfoField;

