import type { Member } from "../types/member.ts";
import './MemberCard.css'

interface Props {
  member: Member;
}

function MemberCard({ member }: Props) {
  const { image, nick } = member;
  return (
    <div className="member-card">
      <img src={image} alt={nick} className="photo"/>
      <h2 className="nick">{nick}</h2>
      <p className="team">BTS</p>
    </div>
  );
}

export default MemberCard;
