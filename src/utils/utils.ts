import type { Edge, FilterOption } from "@/interfaces/feedInterfaces";

/**
 * Pure function which is responsible for filtering the results
 * based on the filters selected.
 *
 * @param {Edge[] | null} searchResult The search data from the api.
 * @param {FilterOption[]} filterOptions Filter options object.
 * @returns {Edge[]}
 */
export const filterSearchResult = (
  searchResult: Edge[] | null,
  filterOptions: FilterOption[]
): Edge[] => {
  if (!searchResult) return [];

  const selectedFilters = filterOptions
    .filter((filter) => filter.isSelected)
    .map((filter) => filter.value);

  if (selectedFilters.length === 0) return searchResult;

  return searchResult.filter((search) =>
    selectedFilters.some((filterValue) => search.node.id.includes(filterValue))
  );
};

/**
 * Helper function to determine weather the search item is
 * a video or not.
 *
 * @param {string} id the id of the feed item.
 * @returns {boolean}
 */
export const isContentVideo = (id: string): boolean => {
  return id.includes("videos");
};
