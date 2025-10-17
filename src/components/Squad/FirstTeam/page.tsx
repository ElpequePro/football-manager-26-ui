import Players from "@/data/leagues/spain1/clubs/fc-barcelona/players.json";
import { useRouter } from "next/navigation";
import { BsHeartPulseFill } from "react-icons/bs";
import { FaCheckSquare } from "react-icons/fa";
import { FaFaceFrown, FaFaceGrinWide, FaFaceMeh, FaFaceSmile, FaLocationArrow } from "react-icons/fa6";
import { BarChart, Bar, Cell } from 'recharts';

export default function SquadFirstTeam() {
    const router = useRouter()

    const positions = ["GK", "DR", "DC", "DL", "WBR", "DM", "WBL", "MR", "MC", "ML", "AMR", "AMC", "AML", "ST"]

    function selectedPosition(name: string) {

        switch (name) {
            case "GK":
                return "bg-[var(--goalkeeper)]"
            case "DC":
            case "DCR":
            case "DCL":
            case "DR":
            case "DL":
                return "bg-[var(--defender)]"
            case "DM":
            case "DMR":
            case "DML":
            case "WBR":
            case "WBL":
                return "bg-[var(--defensive-midfielder)]"
            case "MC":
            case "MCR":
            case "MCL":
            case "MR":
            case "ML":
                return "bg-[var(--midfielder)]"
            case "AMC":
            case "AMCR":
            case "AMCL":
            case "AMR":
            case "AML":
                return "bg-[var(--attacking-midfielder)]"
            case "ST":
                return "bg-[var(--striker)]"
            case "Very Unhappy":
                return <span className="bg-[var(--midfielder)]">{name}</span>
            default:
                return <span className="bg-[var(--midfielder)]">{name}</span>
        }
    }

    function getRatingColor(rating: number) {
        // Assuming rating 0-10, green for 10, yellow starts at 7, red starts at 5, less bright
        const ratio = rating / 10;
        let r, g, b;
        if (ratio >= 0.7) {
            // yellow to green
            const subRatio = (ratio - 0.7) / 0.3;
            r = Math.round(180 * (1 - subRatio));
            g = 180;
            b = 0;
        } else if (ratio >= 0.4) {
            // red to yellow
            const subRatio = (ratio - 0.4) / 0.3;
            r = 180;
            g = Math.round(180 * subRatio);
            b = 0;
        } else {
            // red
            r = 180;
            g = 0;
            b = 0;
        }
        return `rgb(${r}, ${g}, ${b})`;
    }

    function playingTime(name: string) {

        switch (name) {
            case "Delighted":
                return <p className="flex gap-2 items-center"><FaFaceGrinWide className="fill-[#55ff55]" /> Delighted</p>
            case "Very Happy":
                return <p className="flex gap-2 items-center"><FaFaceSmile className="fill-[#8bff0d]" /> Very Happy</p>
            case "Happy":
                return <p className="flex gap-2 items-center"><FaFaceMeh className="fill-[#cfff4f]" /> Happy</p>
            case "Content":
                return <p className="flex gap-2 items-center"><FaFaceMeh className="fill-[#c555c5]" /> Content</p>
            case "Unhappy":
                return <p className="flex gap-2 items-center"><FaFaceMeh /> Unhappy</p>
            case "Very Unhappy":
                return <p className="flex gap-2 items-center"><FaFaceFrown /> Very Unhappy</p>
            default:
                return <p className="flex gap-2 items-center"><FaFaceMeh className="fill-[#c555c5]" /> Content</p>
        }
    }

    return (
        <>
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="text-left">Sel.</th>
                        <th className="text-left">Picked</th>
                        <th className="text-left">Sta.</th>
                        <th className="text-left">Player</th>
                        <th className="text-left">Positions</th>
                        <th className="text-left">Con</th>
                        <th className="text-left">Mor</th>
                        <th className="text-left">Playing Time</th>
                        <th className="text-left">Form</th>
                        <th className="text-left">Apps</th>
                        <th className="text-left">Gls</th>
                        <th className="text-left">Ast</th>
                        <th className="text-left">AVG. Rating</th>
                    </tr>
                </thead>
                <tbody className="overflow-auto">
                    {
                        Players.map((player, index) => {
                            const data = [
                                { id: '1', name: 'Game 1', rating: player.form[0] },
                                { id: '2', name: 'Game 2', rating: player.form[1] },
                                { id: '3', name: 'Game 3', rating: player.form[2] },
                                { id: '4', name: 'Game 4', rating: player.form[3] },
                                { id: '5', name: 'Game 5', rating: player.form[4] },
                            ]
                            console.log(data);

                            return (
                                <tr key={index} className="hover:bg-[#1a1a1a]">
                                    <td>
                                        <input type="checkbox" />
                                    </td>
                                    <td>
                                        {/*
                                        <select name="" id="">
                                            {
                                                positions.map((position, idx) => (
                                                    <option key={idx} value={position}>{position}</option>
                                                ))
                                            }
                                        </select>
                                        */}
                                        <div className={`${selectedPosition(player["selected-position"])} p-2`}>
                                            {player["selected-position"]}
                                        </div>
                                    </td>
                                    <td>
                                        <span>a</span>
                                    </td>
                                    <td>
                                        <img src="" alt="" />
                                        <p className={`hover:underline cursor-pointer w-fit ${player.loan ? 'text-orange-400' : player.loaned ? 'text-blue-400' : ''}`} onClick={() => router.push(`/player/${player.id}`)}>{player.name}</p>
                                    </td>
                                    <td>{player.position}</td>
                                    <td className="flex gap-3 items-center text-xl">
                                        <BsHeartPulseFill className="fill-[#55ff55]" />
                                        <FaCheckSquare className="fill-[#55ff55]" />
                                    </td>
                                    <td>
                                        <span className="bg-[#55ff55] h-6 w-6 text-sm flex items-center justify-center rounded-full text-black">
                                            <FaLocationArrow className="rotate-315" />
                                        </span>
                                    </td>
                                    <td>{playingTime(player["playing-time"])}</td>
                                    <td>
                                        {
                                            <BarChart data={data} width={60} height={30}>
                                                <Bar dataKey="rating">
                                                    {data.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={getRatingColor(entry.rating)} />
                                                    ))}
                                                </Bar>
                                            </BarChart>
                                        }
                                    </td>
                                    <td>{player.appearances}</td>
                                    <td>{player.goals}</td>
                                    <td>{player.assists}</td>
                                    <td className="p-2">
                                        <span className="flex items-center justify-center w-15 font-bold rounded-full bg-green-700">{player["avg-rating"].toFixed(2).padEnd(2)}</span>
                                    </td>
                                </tr>
                            )
                        })}
                </tbody>
            </table>
        </>
    );
}