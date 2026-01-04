export enum ContentType {
  Stories = "stories",
  Videos = "videos",
  Athletes = "athletes",
  Cans = "cans",
}

export interface MainImages {
  imageSrc: string;
}

export interface Title {
  text: string;
}

export interface Node {
  id: string;
  title: Title;
  subHeading: unknown;
  mainImages: MainImages[];
  uriSlug: string;
}

export interface Edge {
  cursor: string;
  node: Node;
}

export interface FeedResponse {
  feed: {
    totalCount: number;
    edges: Edge[];
  };
}

export interface FilterOption {
  label: string;
  value: ContentType;
  isSelected: boolean;
}
