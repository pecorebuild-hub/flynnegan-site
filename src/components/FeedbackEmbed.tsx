const TALLY_FORM_URL = "https://tally.so/r/BEBXo5";

export function FeedbackEmbed() {
  return (
    <iframe
      src={TALLY_FORM_URL}
      width="100%"
      height="100%"
      frameBorder="0"
      marginHeight={0}
      marginWidth={0}
      title="Feedback"
      style={{
        position: "fixed",
        inset: 0,
        border: 0,
        display: "block",
      }}
    />
  );
}
