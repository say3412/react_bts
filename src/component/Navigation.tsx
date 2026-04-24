interface NaviProps {
  index: number;
  onChangeIndex: (newIndex: number) => void;
}

export default function Navigation({ index, onChangeIndex }: NaviProps) {
  const handlePrev = () => {
    onChangeIndex(index - 1);
  };

  const handleNext = () => {
    onChangeIndex(index + 1);
  };

  return (
    <div className="button-container">
      <button className="nav" onClick={handlePrev}>이전</button>
      <button className="nav" onClick={handleNext}>다음</button>
    </div>
  );
}
