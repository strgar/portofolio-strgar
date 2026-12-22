export default function Words({ text }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <span key={i}>
      <span className="wd">{w}</span>
      {i < words.length - 1 ? " " : ""}
    </span>
  ));
}
