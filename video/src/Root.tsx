import { Composition } from "remotion";
import { FPS, TOTAL_DURATION_FRAMES } from "./data/timeline";
import { EvolusiIT } from "./EvolusiIT";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EvolusiIT1999-2026"
        component={EvolusiIT}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          enableVoiceOver: true,
          enableMusic: true,
        }}
      />
    </>
  );
};
