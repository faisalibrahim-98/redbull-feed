import { RiCloseLine } from "@remixicon/react";
import { Button } from "react-aria-components";

interface FilterChipProps {
  label: string;
  value: string;
  isSelected: boolean;
  selectOption: (value: string) => void;
}

/**
 * Filter chip component.
 * This is a dummy ui component.
 *
 * Strucutre: Level 3
 */
const FilterChip = ({
  label,
  value,
  isSelected,
  selectOption,
}: FilterChipProps) => {
  return (
    <Button
      className={`flex border border-white/20 rounded-md items-center gap-1 cursor-pointer text-[14px] text-white ${
        isSelected ? "pl-2 pr-1 bg-white/10" : "bg-transparent px-2"
      }`}
      data-testid={`filter-${value}`}
      onClick={() => selectOption(value)}
    >
      {label}
      {isSelected && <RiCloseLine className="h-4 w-4 text-white" />}
    </Button>
  );
};

export default FilterChip;
