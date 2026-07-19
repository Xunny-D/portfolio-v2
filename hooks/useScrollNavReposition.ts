import { useState, useEffect } from "react";

const useScrollNavReposition = (maxScroll: number = 300) => {
  const [navVariant, setNavVariant] = useState<
    "cyberPunk" | "regular" | "mobile"
  >("cyberPunk");

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    const initialHeight = window.innerHeight;

    if (isTouchDevice) {
      setNavVariant("mobile");

      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heightRatio = window.innerHeight / initialHeight;
      const adjustedMaxScroll = maxScroll * heightRatio;

      if (scrollY > adjustedMaxScroll) {
        setNavVariant("regular");
      } else {
        setNavVariant("cyberPunk");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [maxScroll]);

  return navVariant;
};

export default useScrollNavReposition;
