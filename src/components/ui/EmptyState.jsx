import { Link } from "react-router-dom";
import Button from "./Button";

export default function EmptyState({ icon: Icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      {Icon && (
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue/10 text-blue">
          <Icon size={30} aria-hidden="true" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-ink dark:text-white">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-slate">{description}</p>}
      {actionLabel && (
        <div className="mt-6">
          {actionTo ? (
            <Button as={Link} to={actionTo}>
              {actionLabel}
            </Button>
          ) : (
            <Button onClick={onAction}>{actionLabel}</Button>
          )}
        </div>
      )}
    </div>
  );
}
