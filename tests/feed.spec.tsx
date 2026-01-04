import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContentType } from "@/interfaces/feedInterfaces";
import * as requests from "@/requests/feedRequests";
import { mockFeedData } from "./mockData";
import * as utils from "@/utils/utils";
import Feed from "@/Feed/Feed";

interface mockThreeDots {
  visible: boolean | undefined;
  height: string;
  width: string;
  color: string;
}

vi.mock("react-loader-spinner", () => ({
  ThreeDots: (_: mockThreeDots) => <div />,
}));

// Some basic tests.
// Could be more extensive.
describe("Feed Component", (): void => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(requests, "getFeed").mockImplementation(async () => mockFeedData);
  });

  it("Should load page with correct header", (): void => {
    render(<Feed />);

    expect(screen.getByText("More from Red Bull")).toBeInTheDocument();
  });

  it("Should call getFeed with default options when component is loaded", (): void => {
    render(<Feed />);

    expect(requests.getFeed).toHaveBeenCalledWith("", []);
  });

  it("Should toggle a filter option on click", (): void => {
    render(<Feed />);

    const storiesFilter = screen.getByTestId("filter-stories");
    fireEvent.click(storiesFilter);

    fireEvent.submit(screen.getByTestId("search-bar"));

    expect(requests.getFeed).toHaveBeenCalledWith("", [ContentType.Stories]);
  });

  it("Should apply filterSearchResult before rendering results", (): void => {
    vi.spyOn(utils, "filterSearchResult");
    render(<Feed />);

    expect(utils.filterSearchResult).toHaveBeenCalled();
  });

  it("Should have two card when initially loaded", async (): Promise<void> => {
    render(<Feed />);

    const expectedNoOfCards = mockFeedData.feed.edges.length;

    await waitFor(() => {
      const mediaGrid = screen.queryAllByTestId("media-grid")[0] ?? null;
      expect(mediaGrid).toBeInTheDocument();
      expect(mediaGrid.children.length).toEqual(expectedNoOfCards);
    });
  });
});
