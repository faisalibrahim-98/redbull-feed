import { filterSearchResult, isContentVideo } from "@/utils/utils";
import { ContentType, type FilterOption } from "@/interfaces/feedInterfaces";
import { describe, it, expect } from "vitest";
import { mockFeedData } from "./mockData";

describe("filterSearchResult", (): void => {
  it("Should return an empty array if searchResult is null", (): void => {
    const filterOptions: FilterOption[] = [];
    expect(filterSearchResult(null, filterOptions)).toEqual([]);
  });

  it("Should return original results if no filters are selected", (): void => {
    const filterOptions: FilterOption[] = [
      { label: "Stories", value: ContentType.Stories, isSelected: false },
      { label: "Videos", value: ContentType.Videos, isSelected: false },
      { label: "Athletes", value: ContentType.Athletes, isSelected: false },
      { label: "Cans", value: ContentType.Cans, isSelected: false },
    ];

    expect(filterSearchResult(mockFeedData.feed.edges, filterOptions)).toEqual(
      mockFeedData.feed.edges
    );
  });

  it("Should filter results based on a single selected filter", (): void => {
    const filterOptions: FilterOption[] = [
      { label: "Stories", value: ContentType.Stories, isSelected: false },
      { label: "Videos", value: ContentType.Videos, isSelected: true },
      { label: "Athletes", value: ContentType.Athletes, isSelected: false },
      { label: "Cans", value: ContentType.Cans, isSelected: false },
    ];
    const expected = mockFeedData.feed.edges.filter((edge) =>
      edge.node.id.includes("videos")
    );

    expect(filterSearchResult(mockFeedData.feed.edges, filterOptions)).toEqual(
      expected
    );
  });

  it("Should filter results when multiple filters match", (): void => {
    const filterOptions: FilterOption[] = [
      { label: "Stories", value: ContentType.Stories, isSelected: true },
      { label: "Videos", value: ContentType.Videos, isSelected: true },
      { label: "Athletes", value: ContentType.Athletes, isSelected: false },
      { label: "Cans", value: ContentType.Cans, isSelected: false },
    ];
    const expected = mockFeedData.feed.edges.filter(
      (edge) =>
        edge.node.id.includes(ContentType.Videos) ||
        edge.node.id.includes(ContentType.Stories)
    );

    expect(filterSearchResult(mockFeedData.feed.edges, filterOptions)).toEqual(
      expected
    );
  });
});

describe("isContentVideo", (): void => {
  it("Should return true when id contains 'videos'", (): void => {
    expect(isContentVideo(mockFeedData.feed.edges[0].node.id)).toBe(true);
  });

  it("Should return false when id does not contain 'videos'", (): void => {
    expect(isContentVideo(mockFeedData.feed.edges[1].node.id)).toBe(false);
  });
});
