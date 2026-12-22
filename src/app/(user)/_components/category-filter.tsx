import { Button } from "@/components/ui/button";
import { categories, type Category } from "../_lib/catalog";

const labels = Object.entries(categories) as [Category, string][];

/** Only offers categories in use, and hides itself when there is no choice. */
export function CategoryFilter({
  used,
  value,
  onChange,
}: {
  used: Set<Category>;
  value: Category | "";
  onChange: (value: Category | "") => void;
}) {
  if (used.size < 2) return null;
  return (
    <div
      role="group"
      aria-label="Filter kategori"
      className="flex flex-wrap gap-2"
    >
      <Button
        variant="filter"
        size="sm"
        aria-pressed={!value}
        onClick={() => onChange("")}
      >
        Semua
      </Button>
      {labels
        .filter(([category]) => used.has(category))
        .map(([category, label]) => (
          <Button
            key={category}
            variant="filter"
            size="sm"
            aria-label={label}
            aria-pressed={category === value}
            onClick={() => onChange(category)}
          >
            {category === "warung" ? "Warung" : label}
          </Button>
        ))}
    </div>
  );
}
