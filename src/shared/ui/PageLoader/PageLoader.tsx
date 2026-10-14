interface PageLoaderProps {
  label: string;
}

export function PageLoader({ label }: PageLoaderProps) {
  return (
    <div className="container page">
      <p role="status">{label}…</p>
    </div>
  );
}
