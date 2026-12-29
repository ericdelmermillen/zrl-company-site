"use client";

import { useState, useEffect, memo } from "react";
import { type IconType } from "react-icons";
import { type WallPaperProps } from "@/typing/interfaces";
import { 
  ADMIN_ICON_OPTIONS,
  DEFAULT_ICON_OPTIONS,
  LOGIN_ICON_OPTIONS,
  NOT_FOUND_ICON_OPTIONS,
} from "@/constants/icons";
import { getNumberOfColumnsByWindowWidth } from "@/utils/clientUtils";
import { 
  NUMBER_OF_WALLPAPER_ROWS, 
  RESIZE_DEBOUNCE_DELAY, 
  WALLPAPER_ICON_ROTATION_INTERVAL 
} from "@/constants/settings";
import WallPaperRow from "@/components/WallPaperRow/WallPaperRow";
import "./WallPaper.scss";

const WallPaper = memo(({ variant }: WallPaperProps) => {
  const [ columns, setColumns ] = useState<number>(0);
  const [ iconsMatrix, setIconsMatrix ] = useState<IconType[][]>([]);

  const iconOptions = variant === "admin"
    ? ADMIN_ICON_OPTIONS
    : variant === "login"
    ? LOGIN_ICON_OPTIONS
    : variant === "not-found"
    ? NOT_FOUND_ICON_OPTIONS
    : DEFAULT_ICON_OPTIONS;

  // useEffect to set the initial number of columns on the client after hydration
  useEffect(() => {
    setColumns(getNumberOfColumnsByWindowWidth());
  }, []);
  
  // useEffect to attach the resize eventListener to update columns value
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      // Debounce to prevent thrashing matrix generation on every pixel drag
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setColumns(getNumberOfColumnsByWindowWidth());
      }, RESIZE_DEBOUNCE_DELAY);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // useEffect to set the 2d array of icons and to trigger the setInterval to update it
  useEffect(() => {
    if (columns <= 0) {
      return;
    }

    const buildMatrix = (): IconType[][] => {
      return Array.from({ length: NUMBER_OF_WALLPAPER_ROWS }, () => {
        return Array.from({ length: columns }, () => {
          const randomIdx = Math.floor(Math.random() * iconOptions.length);
          return iconOptions[randomIdx];
        });
      });
    };

    setIconsMatrix(buildMatrix());
 
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval: ReturnType<typeof setInterval> = setInterval(() => {
      setIconsMatrix(buildMatrix());
    }, WALLPAPER_ICON_ROTATION_INTERVAL);

    return () => clearInterval(interval);
  }, [iconOptions, columns]);

  return (
    <div className="wallpaper">
      <div className="wallpaper__inner">
        {iconsMatrix.map((rowIcons, idx) => (

          <WallPaperRow
            key={idx}
            rowClassName="wallpaper__row"
            itemClassName="wallpaper__item"
            iconClassName="wallpaper__icon"
            rowIcons={rowIcons}
          />
        ))}

      </div>
    </div>
  );
});

export default WallPaper;