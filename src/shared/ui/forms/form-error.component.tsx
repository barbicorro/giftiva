export function FormError({ message }: { message: string | null }) {
  return (
    <p role="alert" className="font-semibold text-danger empty:hidden">
      {message}
    </p>
  );
}
