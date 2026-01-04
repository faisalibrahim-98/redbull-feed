import axios, { type AxiosResponse } from "axios";
import type { ContentType, FeedResponse } from "@/interfaces/feedInterfaces";

const apiKey = import.meta.env.VITE_REDBULL_API_KEY ?? "";
const baseUrl = `https://api-staging.redbull.com/v1/graphql/rrn:gql-queries:4c761782-8984-5de2-a693-d0ce794ccaa4?imageWidth=340&imageHeight=280&apiKey=${apiKey}`;

/**
 * Helper function to create queryparamters string
 * based on users selected options.
 *
 * @param {string} searchText
 * @param {ContentType[]} contentType
 * @returns {string}
 */
const createQueryParameters = (
  searchText: string,
  contentType: ContentType[],
  pageSize: number,
  offset: string
): string => {
  let queryParam = "";

  queryParam = `${queryParam}&offset=${offset}`;
  queryParam = `${queryParam}&pageSize=${pageSize}`;

  if (searchText) {
    queryParam = `&searchText=${searchText}`;
  }

  if (contentType.length) {
    queryParam = `${queryParam}&contentTypes=[${contentType
      .map((value: string) => `"${value}"`)
      .join(",")}]`;
  }

  return queryParam;
};

/**
 * Api request to get the search reuslt data
 *
 * @param {string} searchText
 * @param {ContentType[]} contentType
 * @returns {Promise<FeedResponse>}
 */
export const getFeed = async (
  searchText: string,
  contentType: ContentType[],
  pageSize: number,
  offset: string
): Promise<FeedResponse> => {
  try {
    const queryParam = createQueryParameters(searchText, contentType, pageSize, offset);

    const response = await axios.get<AxiosResponse<FeedResponse>>(
      `${baseUrl}${queryParam}`
    );

    return response.data.data;
  } catch (err: unknown) {
    console.log("[feedRequests.ts] - getFeed - API Error:", err);
    throw err;
  }
};
