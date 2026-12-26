import { useTheme } from "next-themes";
import { Image } from "@nextui-org/react";

import { publicAsset } from "@/lib/public-asset";
const MiniPic = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div>
      {isDark ? (
        <Image
          alt="cover"
          className="rounded-b-none object-cover"
          src={publicAsset("/mini-dark.jpg")}
        />
      ) : (
        <Image
          alt="cover"
          className="rounded-b-none object-cover"
          src={publicAsset("/mini-light.jpg")}
        />
      )}
    </div>
  );
};

export default MiniPic;
