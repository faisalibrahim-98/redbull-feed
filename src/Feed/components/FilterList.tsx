import type { FilterOption } from "@/interfaces/feedInterfaces";
import FilterChip from "./FilterChip";

interface FilterListProps {
  filterOptions: FilterOption[];
  selectOption: (value: string) => Promise<void>;
}

/**
 * Filter list component.
 * Includes all the filter chips.
 * 
 * Strucutre: Level 2
 */
const FilterList = ({ filterOptions, selectOption }: FilterListProps) => {
  return (
    <>
      {filterOptions.map((option) => {
        return (
          <FilterChip
            key={option.value}
            label={option.label}
            value={option.value}
            isSelected={option.isSelected}
            selectOption={selectOption}
          />
        );
      })}
    </>
  );
};
export default FilterList;
