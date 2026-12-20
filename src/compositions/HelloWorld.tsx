import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const HelloWorldComposition = () => {
  return (
    <Composition
      id="HelloWorld"
      component={HelloWorld}
      durationInFrames={120}
      fps={30}
      width={1280}
      height={720}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const HelloWorld: React.FC<Props> = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 14,
      stiffness: 120,
      mass: 0.8,
    },
  });

  const titleY = interpolate(titleSpring, [0, 1], [60, 0]);
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.9, 1]);

  const subtitleOpacity = interpolate(frame, [18, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const circleSize = 100;
  const circleX =
    width / 2 + Math.sin(frame / 18) * (width / 2 - 140) - circleSize / 2;
  const circleY = height - 200 - Math.abs(Math.sin(frame / 9)) * 70;
  const circleScale = 1 + Math.sin(frame / 5) * 0.08;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #312e81 100%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `translateY(${titleY}px) scale(${titleScale})`,
            opacity: titleOpacity,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -2,
              color: "#f8fafc",
              textShadow: "0 8px 32px rgba(0, 0, 0, 0.35)",
            }}
          >
            Hello Remotion
          </h1>
          <p
            style={{
              margin: "20px 0 0",
              fontSize: 30,
              fontWeight: 500,
              color: "#a5b4fc",
              opacity: subtitleOpacity,
            }}
          >
            A tiny starter animation
          </p>
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          left: circleX,
          top: circleY,
          width: circleSize,
          height: circleSize,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #f472b6 0%, #fb923c 100%)",
          boxShadow: "0 0 40px rgba(244, 114, 182, 0.55)",
          transform: `scale(${circleScale})`,
        }}
      />
    </AbsoluteFill>
  );
};
