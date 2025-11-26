interface ErrorComponentProps {
  title?: string;
  error: Error | unknown;
}

function ErrorComponent({ title = "Error", error }: ErrorComponentProps) {
  const errorMessage =
    error instanceof Error ? error.message : "An unexpected error occurred";

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error: {errorMessage}</p>
      </div>
    </div>
  );
}

export default ErrorComponent;
