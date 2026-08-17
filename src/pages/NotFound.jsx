import { Link } from "react-router-dom";
import { Cpu, ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[70vh] flex-col items-center justify-center text-center py-16">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue/10 text-blue mb-6">
        <Cpu size={30} />
      </span>
      <h1 className="text-6xl font-bold text-ink dark:text-white">404</h1>
      <p className="mt-3 max-w-sm text-slate">
        This page seems to have been unplugged. Let's get you back to browsing tech that works.
      </p>
      <Button as={Link} to="/" className="mt-8" icon={ArrowLeft}>
        Back to Home
      </Button>
    </div>
  );
}
