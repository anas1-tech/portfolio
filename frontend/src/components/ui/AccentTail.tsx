/** Sets the last word of a phrase in the accent colour (the design's "I build ... for the <web>."). */
export default function AccentTail({ text }: { text: string }) {
  const i = text.trimEnd().lastIndexOf(" ");
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)} <span className="text-accent">{text.slice(i + 1)}</span>
    </>
  );
}
