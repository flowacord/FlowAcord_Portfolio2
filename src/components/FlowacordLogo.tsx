/** The wordmark. "Flow" is navy on light grounds and near-white on the navy footer. */
export default function FlowacordLogo({ size = 28, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <img
      src={onDark ? "/Artboard 1.svg" : "/flowacord-logo-navy.svg"}
      alt="Flowacord"
      style={{ display: "inline-block", width: "auto", height: `${size}px`, userSelect: "none" }}
    />
  );
}
