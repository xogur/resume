type EmphasisProps = {
  text: string;
};

// 데이터 문자열의 **강조** 구간을 형광펜 표시(<mark>)로 바꾼다. 다른 마크업은 해석하지 않는다.
export function Emphasis({ text }: EmphasisProps) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={index} className="emphasis">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
