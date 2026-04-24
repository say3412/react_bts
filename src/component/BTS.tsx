import { useState } from 'react'
import type {Member} from '../types/member'
import MemberCard from './MemberCard';
import Navigation from './Navigation';
import './BTS.css'

interface BTSProps {
  members: Member[]
}

function BTS({members}: BTSProps) {
  const [index, setIndex] = useState<number>(0);
  const changeIndex = (newIndex: number): void => {
    const len = members.length;
    setIndex((newIndex + len) % len);
  };

  return (
    <div>
        <MemberCard member={members[index]} />
        <Navigation index={index} onChangeIndex={changeIndex}/>
    </div>
  )
}

export default BTS