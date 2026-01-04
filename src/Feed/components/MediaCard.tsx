import { RiPlayLargeFill } from "@remixicon/react";
import { Button } from "react-aria-components";

interface MediaCardProps {
  headline: string;
  imgSrc: string;
  isVideo: boolean;
}

/**
 * Media card component.
 * This is a dummy ui component.
 *
 * Strucutre: Level 3
 */
const MediaCard = ({ headline, imgSrc, isVideo }: MediaCardProps) => {
  return (
    <div className="relative flex flex-col w-[340px] h-[280px] border-[0.81px] p-4 border-white/10 rounded-lg overflow-hidden">
      <img
        src={imgSrc}
        alt={headline}
        className="absolute inset-0 object-cover z-10"
      />

      <div className="absolute inset-0 bg-card-gradient z-20"></div>

      {isVideo && (
        <>
          <div className="absolute inset-0 flex items-center justify-center z-40">
            <Button className="bg-white/10 backdrop-blur-[20px] p-4 rounded-full shadow-md">
              <RiPlayLargeFill className="w-8 h-8 text-white cursor-pointer" />
            </Button>
          </div>
          {/* Enable if duration is given */}
          {/* Same code with differnet confition can be used for story */}
          {/* <div className="relative z-30 self-end">
            <p className="text-white text-xs font-bold">0 Min</p>
          </div> */}
        </>
      )}

      <div className="relative z-30 flex-1 h-full content-end">
        <p className="text-white text-[17px] font-bold">{headline}</p>
      </div>
    </div>
  );
};

export default MediaCard;
