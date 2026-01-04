import { RiCloseLine, RiSearch2Line } from "@remixicon/react";
import type { FormEvent } from "react";
import {
  SearchField as AriaSearchField,
  Group as AriaGroup,
  Form as AriaForm,
  FieldError,
  Button,
  Input,
} from "react-aria-components";

interface SearhBarProps {
  searchText: string;
  setSearchText: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

/**
 * Search bar component.
 *
 * Strucutre: Level 2
 */
const SearchBar = ({ searchText, setSearchText, onSubmit }: SearhBarProps) => {
  return (
    <AriaForm onSubmit={onSubmit}>
      <AriaSearchField aria-label="Search field" className="flex flex-col" isRequired>
        <AriaGroup className="flex items-center border border-white/10 rounded-full bg-white/5 overflow-hidden px-3 py-2 md:px-6 md:py-3 text-white/60">
          <Input
            className="grow border-0 text-sm md:text-[17px] outline-none"
            placeholder="Search the World of Red Bull"
            value={searchText}
            type="text"
            onChange={(e) => setSearchText(e.target.value)}
            data-testid="search-bar"
          />
          {searchText.length > 0 ? (
            <Button
              aria-label="Search"
              onClick={() => setSearchText("")}
              type="button"
              className="flex justify-center items-center bg-transparent border border-white/20 rounded-full cursor-pointer shrink-0 h-9 w-9"
            >
              <RiCloseLine className="h-4 w-4 text-white" />
            </Button>
          ) : (
            <Button
              aria-label="Clear"
              type="submit"
              className="bg-transparent border-0 cursor-pointer shrink-0"
            >
              <RiSearch2Line className="h-6 w-6 text-white" />
            </Button>
          )}
        </AriaGroup>
        <FieldError className="text-white text-[14px] pl-4 mt-2" />
      </AriaSearchField>
    </AriaForm>
  );
};
export default SearchBar;
