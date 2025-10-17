'use client'

import Link from "next/link";
import { useParams } from "next/navigation";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import Players from "@/data/leagues/spain1/clubs/fc-barcelona/players.json";

export default function SquadFirstTeamPlayer() {
    const params = useParams();
    const id = params.id as string;

    const player = Players.find(player => player.id.toString() === id);

    return (
        <>
            <section className="top-block">
                <img src="" alt="" />
                <div>
                    <div className="flex gap-2">
                        <div>
                            <FaChevronUp className="text-sm" />
                            <FaChevronDown className="text-sm" />
                        </div>
                        <div>
                            <div className="flex gap-3 items-center">
                                <h1>{player?.name}</h1>
                                <span className="rounded bg-red-500">{player?.number}</span>
                            </div>
                            <p>Midfielder (Centre), Attacking Midfielder (Right, Left, Centre)</p>
                            <div className="flex gap-4 pl-5">
                                <p>{player?.nationality}</p>
                                <p>{player?.age} years old (28/5/2000)</p>
                            </div>
                        </div>
                        <div>
                            <h1>Player Team</h1>
                        </div>
                    </div>
                    <div>
                        <h1>Player Stars</h1>
                    </div>
                </div>
                <div className="flex justify-between">
                    <button className="flex items-center gap-2 py-1 px-2">Actions<FaChevronDown /></button>
                    <ul className="flex gap-4">
                        <li><Link href={`${id}`}>Overview</Link></li>
                        <li><Link href={`${id}/personal`}>Personal</Link></li>
                        <li><Link href={`${id}/performance`}>Performance</Link></li>
                        <li><Link href={`${id}/career`}>Career</Link></li>
                        <li><Link href={`${id}/comparison`}>Comparison</Link></li>
                    </ul>
                </div>
            </section>
            <section className="mid-block">

            </section>
            <section className="bottom-block">

            </section>
        </>
    );
}