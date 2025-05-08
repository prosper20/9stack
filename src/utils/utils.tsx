export const highlightLastChar = (text: string) => {
  const main = text.slice(0, -1);
  const last = text.slice(-1);
  return (
    <>
      {main}
      <span className="text-blue-500">{last}</span>
    </>
  );
};