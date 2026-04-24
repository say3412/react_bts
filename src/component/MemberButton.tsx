interface UpProps {
  btnUp: () => void;
}

export function MemberButtonUp({ btnUp }: UpProps) {
  return (
    <>
      <button onClick={btnUp}>
        <span>다음</span>
      </button>
    </>
  );
}

interface DonwProps {
  btnDonw: () => void;
}
export function MemberButtonDown({ btnDonw }: DonwProps) {
  return (
    <>
      <button onClick={btnDonw}>
        <span>이전</span>
      </button>
    </>
  );
}
