import type { FeedResponse } from "@/interfaces/feedInterfaces";

export const mockFeedData: FeedResponse = {
  feed: {
    totalCount: 10000,
    edges: [
      {
        cursor: "1234567abcd",
        node: {
          id: "rrn:content:videos:123",
          title: {
            text: "testTitle1",
          },
          subHeading: null,
          mainImages: [
            {
              imageSrc: "https://img.example.com/images/123",
            },
          ],
          uriSlug: "testSlug",
        },
      },
      {
        cursor: "1234567abcd",
        node: {
          id: "rrn:content:stories:123",
          title: {
            text: "testTitle2",
          },
          subHeading: null,
          mainImages: [
            {
              imageSrc: "https://img.example.com/images/123",
            },
          ],
          uriSlug: "testSlug",
        },
      },
    ],
  },
};
