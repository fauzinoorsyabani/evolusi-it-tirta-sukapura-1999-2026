import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, Sequence, staticFile, Solid } from "remotion";
import {
  SCENES,
  TRANSITION_FRAMES,
  VO_DELAY_FRAMES,
} from "./data/timeline";
import { ClosingScene } from "./scenes/ClosingScene";
import { IntroScene } from "./scenes/IntroScene";
import { Scene1Dos } from "./scenes/Scene1Dos";
import { Scene2Online } from "./scenes/Scene2Online";
import { Scene3WebMobile } from "./scenes/Scene3WebMobile";
import { Scene4Gis } from "./scenes/Scene4Gis";
import { Scene5Command } from "./scenes/Scene5Command";

export type EvolusiITProps = {
  enableVoiceOver: boolean;
  enableMusic: boolean;
};

const SceneAudio: React.FC<{
  audioFile: string;
  enableVoiceOver: boolean;
  enableSfx: boolean;
}> = ({ audioFile, enableVoiceOver, enableSfx }) => (
  <>
    {enableSfx && (
      <Sequence durationInFrames={18}>
        <Audio
          src={staticFile("assets/audio/sfx-transition.wav")}
          volume={0.22}
        />
      </Sequence>
    )}
    {enableVoiceOver && (
      <Sequence from={VO_DELAY_FRAMES}>
        <Audio src={staticFile(audioFile)} volume={1} />
      </Sequence>
    )}
  </>
);

export const EvolusiIT: React.FC<EvolusiITProps> = ({
  enableVoiceOver,
  enableMusic,
}) => {
  const dissolve = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <>
      <AbsoluteFill style={{ backgroundColor: "#0D1016" }}>
        {/* Warm minimalist felt-piano documentary bed matched to full 108s runtime */}
        {enableMusic && (
          <Audio
            src={staticFile("assets/audio/bgm.wav")}
            volume={enableVoiceOver ? 0.2 : 0.42}
          />
        )}
      
        <TransitionSeries>
          {/* Prolog — Dark matte cinema */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.intro.durationFrames}
          >
            <IntroScene />
            <SceneAudio
              audioFile={SCENES.intro.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={false}
            />
          </TransitionSeries.Sequence>
      
          <TransitionSeries.Transition presentation={fade()} timing={dissolve} />
      
          {/* Babak I (1999–2004) — Warm archival paper */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.era1.durationFrames}
          >
            <Scene1Dos />
            <SceneAudio
              audioFile={SCENES.era1.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={enableMusic}
            />
          </TransitionSeries.Sequence>
      
          <TransitionSeries.Transition presentation={fade()} timing={dissolve} />
      
          {/* Babak II (2011–2012) — Deep matte slate blueprint */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.era2.durationFrames}
          >
            <Scene2Online />
            <SceneAudio
              audioFile={SCENES.era2.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={enableMusic}
            />
          </TransitionSeries.Sequence>
      
          <TransitionSeries.Transition presentation={fade()} timing={dissolve} />
      
          {/* Babak III (2015–2021) — Crisp gallery ivory chronology */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.era3.durationFrames}
          >
            <Scene3WebMobile />
            <SceneAudio
              audioFile={SCENES.era3.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={enableMusic}
            />
          </TransitionSeries.Sequence>
      
          <TransitionSeries.Transition presentation={fade()} timing={dissolve} />
      
          {/* Babak IV (2023–2025) — Deep slate topographic GIS plate */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.era4.durationFrames}
          >
            <Scene4Gis />
            <SceneAudio
              audioFile={SCENES.era4.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={enableMusic}
            />
          </TransitionSeries.Sequence>
      
          <TransitionSeries.Transition presentation={fade()} timing={dissolve} />
      
          {/* Babak V (2026) — Matte obsidian 4-screen command wall */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.era5.durationFrames}
          >
            <Scene5Command />
            <SceneAudio
              audioFile={SCENES.era5.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={enableMusic}
            />
          </TransitionSeries.Sequence>
      
          <TransitionSeries.Transition presentation={fade()} timing={dissolve} />
      
          {/* Epilog (2027–2030) — Warm archival ivory end-title */}
          <TransitionSeries.Sequence
            durationInFrames={SCENES.closing.durationFrames}
          >
            <ClosingScene />
            <SceneAudio
              audioFile={SCENES.closing.audioFile}
              enableVoiceOver={enableVoiceOver}
              enableSfx={enableMusic}
            />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
      <Solid
        width={1920}
        height={1080}
        color="gray"
        style={{ position: "absolute" }}
      />
      <Solid
        width={1920}
        height={1080}
        color="gray"
        style={{ position: "absolute" }}
      />
      <Solid
        width={1920}
        height={1080}
        color="gray"
        style={{ position: "absolute" }}
      />
    </>
  );
};
