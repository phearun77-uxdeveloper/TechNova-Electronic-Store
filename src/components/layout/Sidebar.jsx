export default function Sidebar({ children, className = "" }) {
  return (
    <aside
      className={`hidden lg:block w-64 shrink-0 ${className}`}
      aria-label="Product filters"
    >
      <div className="sticky top-24 flex flex-col gap-6">{children}</div>
    </aside>
  );
}
