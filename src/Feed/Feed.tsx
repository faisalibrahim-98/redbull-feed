import { useEffect, useState, type FormEvent } from "react";
import { filterSearchResult } from "@/utils/utils";
import { getFeed } from "@/requests/feedRequests";
import { ThreeDots } from "react-loader-spinner";
import FilterList from "./components/FilterList";
import SearchBar from "./components/SearchBar";
import MediaGrid from "./components/MediaGrid";
import {
  type FilterOption,
  ContentType,
  type Edge,
} from "@/interfaces/feedInterfaces";
import { Button } from "react-aria-components";

/**
 * The main feed component which is the wrapper component.
 * All control will be in this main component.
 * All api calls will be made from this component.
 *
 * Structure: Level 1
 */
const Feed = () => {
  const [searchResult, setSearchResult] = useState<Edge[]>([]);
  const [searchText, setSearchText] = useState("");
  const [offset, setOffset] = useState("");
  const pageSize = 30;

  const [filterOptions, setFilterOptions] = useState<FilterOption[]>([
    { label: "Stories", value: ContentType.Stories, isSelected: false },
    { label: "Videos", value: ContentType.Videos, isSelected: false },
    { label: "Athletes", value: ContentType.Athletes, isSelected: false },
    { label: "Cans", value: ContentType.Cans, isSelected: false },
  ]);

  // Update filter options when a user selects or unselects a filter chip.
  const selectOption = async (value: string): Promise<void> => {
    const updatedOptions = filterOptions.map((op) => {
      if (value === op.value) {
        op.isSelected = !op.isSelected;
      }
      return op;
    });

    setFilterOptions([...updatedOptions]);

    // If the requirment is to load new data on filter select then
    // uncomment the code below and remove the filterSearchResult function.
  };

  // Gets the feed data from the api and passes in the search and conent types.
  const getFeedData = async (searchText: string): Promise<void> => {
    try {
      const selectedFilters = filterOptions
        .filter((option) => option.isSelected)
        .map((option) => option.value);

      const data = await getFeed(searchText, selectedFilters, pageSize, offset);
      setSearchResult((prev) => [...prev, ...data.feed.edges]);
      const lastItemCursor = data.feed.edges?.at(-1)?.cursor;
      if (lastItemCursor) {
        setOffset(lastItemCursor);
      }
    } catch (err: unknown) {
      console.log("[Feed.tsx] - getFeedData - API Error:", err);
    }
  };

  const onClickLoadMore = () => {
    getFeedData(searchText);
  };

  // Get the data when users submits the form.
  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    getFeedData(searchText);
  };

  // Initial feed data fetch when component loads.
  useEffect((): void => {
    getFeedData(searchText);
  }, []);

  return (
    <div className="flex flex-col items-center gap-10 px-4 py-10 md:px-10 md:py-10 lg:p-16">
      <h1 className="text-white font-bold text-2xl md:text-[41px]">
        More from Red Bull
      </h1>

      <div className="w-[343px] md:w-[688px] lg:w-[800px]">
        <SearchBar
          searchText={searchText}
          setSearchText={setSearchText}
          onSubmit={onSubmit}
        />

        <div className="flex gap-3 justify-center mt-3">
          <FilterList
            filterOptions={filterOptions}
            selectOption={selectOption}
          />
        </div>
      </div>

      <ThreeDots
        visible={!searchResult}
        height="80"
        width="80"
        color="#ffffff"
      />

      <MediaGrid
        searchResult={filterSearchResult(searchResult, filterOptions)}
      />

      <Button className="text-white cursor-pointer" onClick={onClickLoadMore}>
        Load More
      </Button>
    </div>
  );
};
export default Feed;
