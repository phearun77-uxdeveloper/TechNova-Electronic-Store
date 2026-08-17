import { Wrench } from "lucide-react";
import SetupSelector from "../components/builder/SetupSelector";
import SetupSummary from "../components/builder/SetupSummary";
import { BUILDER_CATEGORIES } from "../constants";

export default function BuildYourSetup() {
  return (
    <div className="container-shell py-8 sm:py-10">
      <div className="mb-8">
        <h1 className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-ink dark:text-white">
          <Wrench className="text-blue" /> Build Your Setup
        </h1>
        <p className="mt-1 max-w-xl text-sm text-slate">
          Pick a component for each category to assemble a complete desk setup, then add everything to your cart in one click.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">
          {BUILDER_CATEGORIES.map((slot) => (
            <SetupSelector key={slot.id} slot={slot} />
          ))}
        </div>
        <div>
          <SetupSummary />
        </div>
      </div>
    </div>
  );
}
