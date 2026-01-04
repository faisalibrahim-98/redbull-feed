import type { Edge } from "@/interfaces/feedInterfaces";
import { isContentVideo } from "@/utils/utils";
import MediaCard from "./MediaCard";

interface MediaGridProps {
  searchResult: Edge[] | null;
}

/**
 * Media grid component.
 * The main grid component.
 * This serves as the grid for all the media cards.
 *
 * Strucutre: Level 2
 */
export const MediaGrid = ({ searchResult }: MediaGridProps) => {
  return (
    <>
      {searchResult && searchResult.length > 0 && (
        <div
          className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-2 xl:grid-cols-3 xl:gap-6"
          data-testid="media-grid"
        >
          {searchResult.map((edge) => (
            <MediaCard
              key={edge.node.id}
              headline={edge.node.title.text}
              imgSrc={edge.node.mainImages[0].imageSrc}
              isVideo={isContentVideo(edge.node.id)}
            />
          ))}
        </div>
      )}
    </>
  );
};
export default MediaGrid;

// Flexbox Solution
/* <>
  {searchResult && searchResult.length > 0 && (
    <div className="flex gap-2.5 md:gap-2 lg:gap-6 flex-wrap justify-center">
      {searchResult.map........}
    </div>
  )}
</>; */
