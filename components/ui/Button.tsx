export interface ButtonProps {
  children: React.ReactNode;
}

export function Button({ children }: ButtonProps): JSX.Element {
  return (
    <button className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:opacity-50">
      {children}
    </button>
  );
}
