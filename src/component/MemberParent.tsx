import { useState } from "react";
import type { Member } from "../types/member.ts";
import MemberCard from "./MemberCard";
import { MemberButtonUp } from "./MemberButton.tsx";
import { MemberButtonDown } from "./MemberButton.tsx";

interface Props {
  members: Member[];
}

export default function MemberParent({ members }: Props) {
  const [index, setIndex] = useState<number>(0);
  const len = members.length;
  const updateUP = () => setIndex((c) => (c + 1 + len) % len);
  const updateDown = () => setIndex((c) => (c - 1 + len) % len);

  return (
    <>
      <MemberCard member={members[index]} />
      <MemberButtonDown btnDonw={updateDown} />
      <MemberButtonUp btnUp={updateUP} />
    </>
  );
}
