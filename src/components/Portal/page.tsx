import { FaChevronRight, FaSearch, FaThumbsUp } from "react-icons/fa"
import { FaArrowTrendDown, FaArrowTrendUp, FaBriefcaseMedical, FaChevronDown, FaChevronUp, FaEllipsis, FaEquals, FaMessage, FaUserTie } from "react-icons/fa6"
import { IoCheckmarkDoneOutline } from "react-icons/io5"
import { LuGlobe, LuSearchCheck } from "react-icons/lu"
import LeagueTable from '@/data/leagues/spain1/league-table.json'

export default function PortalOverview() {

    const tasks = 0
    const unread = 0

    return (
        <div className="flex h-full">
            <section className="w-4/10 p-3">
                <h1>Messages</h1>
                <div className="flex">
                    <ul className="flex rounded-lg border w-fit overflow-hidden">
                        <li className="px-3 py-2 hover:bg-purple-600 cursor-pointer">All</li>
                        <li className="px-3 py-2 hover:bg-purple-600 cursor-pointer">New</li>
                        <li className="px-3 py-2 hover:bg-purple-600 cursor-pointer">Tasks ({tasks})</li>
                        <li className="px-3 py-2 hover:bg-purple-600 cursor-pointer">Unread ({unread})</li>
                    </ul>
                    <ul className="flex gap-5 items-center w-1/2 justify-end">
                        <li><FaSearch /></li>
                        <li><IoCheckmarkDoneOutline className="text-lg text-green-400" /></li>
                        <li><FaEllipsis /></li>
                    </ul>
                </div>
                <div>
                    <details open>
                        <summary className="rounded bg-blue-900 px-3 py-2 cursor-pointer">Sat 3rd Jan</summary>
                        <ul>
                            <li className="flex p-4 pl-7 hover:bg-gray-900">
                                <div className="flex items-center gap-2 w-3/4">
                                    <span className="bg-gray-600 p-3 rounded-full"><FaBriefcaseMedical className="text-xl" /></span>
                                    <div className="flex flex-col pt-2">
                                        <p className="text-sm">George Lynch</p>
                                        <p className="text-lg">Injury to Adam Webster</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 justify-end w-1/4 pt-3">
                                    <span><IoCheckmarkDoneOutline className="text-xl text-green-400" /></span>
                                    <p>16:20</p>
                                </div>
                            </li>
                            <li className="flex p-4 pl-7 hover:bg-gray-900">
                                <div className="flex items-center gap-2 w-3/4">
                                    <span className="bg-gray-600 p-3 rounded-full"><FaUserTie className="text-xl" /></span>
                                    <div className="flex flex-col pt-2">
                                        <p className="text-sm">Simon Newton</p>
                                        <p className="text-lg">Recruitment Focus Update</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 justify-end w-1/4 pt-3">
                                    <span><IoCheckmarkDoneOutline className="text-xl" /></span>
                                    <p>15:35</p>
                                </div>
                            </li>
                            <li className="flex p-4 pl-7 hover:bg-gray-900">
                                <div className="flex items-center gap-2 w-3/4">
                                    <span className="bg-gray-600 p-3 rounded-full"><FaUserTie className="text-xl" /></span>
                                    <div className="flex flex-col pt-2">
                                        <p className="text-sm">Jeff Vetere</p>
                                        <p className="text-lg">Squad Dynamics Update</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 justify-end w-1/4 pt-3">
                                    <span><IoCheckmarkDoneOutline className="text-xl" /></span>
                                    <p>12:00</p>
                                </div>
                            </li>
                            <li className="flex p-4 pl-7 hover:bg-gray-900">
                                <div className="flex items-center gap-2 w-3/4">
                                    <span className="bg-gray-600 p-3 rounded-full"><LuSearchCheck className="text-xl" /></span>
                                    <div className="flex flex-col pt-2">
                                        <p className="text-sm">James Field</p>
                                        <p className="text-lg">Match Preparation: Manchester United</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 items-center justify-end w-1/4 h-fit pt-3">
                                    <span><FaMessage className="text-lg" /></span>
                                    <span><IoCheckmarkDoneOutline className="text-xl" /></span>
                                    <p>11:40</p>
                                </div>
                            </li>
                        </ul>
                    </details>
                </div>
            </section>
            <section className="w-6/10 grid grid-cols-[repeat(5, 1fr)] grid-rows-[repeat(5, 1fr)] gap-3">
                <div className="border rounded-xl p-3" style={{ gridArea: '1 / 1 / 2 / 3' }}>
                    <h1 className="flex items-center gap-2"><LuGlobe />See All News<FaChevronRight /></h1>
                </div>
                <div className="border rounded-xl p-3" style={{ gridArea: '2 / 1 / 3 / 2' }}>
                    <h1>Team Report</h1>
                    <div>
                        <img src="" alt="" />
                        <div>
                            <p>Real Madrid (H)</p>
                            <p>2nd in EA Sports LaLiga | Today</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div>
                            <p>Form</p>

                        </div>
                        <div>
                            <p>General Performance</p>
                            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffff0066] text-yellow-200 w-fit"><FaThumbsUp />Better</span>
                        </div>
                    </div>
                </div>
                <div className="border rounded-xl p-3" style={{ gridArea: '2 / 2 / 3 / 3' }}>
                    <h1>Fixtures</h1>
                    <div className="flex justify-between">
                        <span className="flex gap-2">
                            <img src="" alt="" />
                            <p>EA Sports LaLiga</p>
                        </span>
                        <p>GW19 | 28/12/25</p>
                    </div>
                    <div>
                        <div className="flex gap-2">
                            <span className="flex gap-2 w-1/3">
                                <p>Sevilla CF</p>
                                <img src="" alt="" />
                            </span>
                            <p className="w-1/3">4-1</p>
                            <span className="flex gap-2 w-1/3">
                                <img src="" alt="" />
                                <p className="text-orange-600">FC Barcelona</p>
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <span className="flex gap-2 w-1/3">
                                <p>...</p>
                                <img src="" alt="" />
                            </span>
                            <p className="w-1/3">3-1</p>
                            <span className="flex gap-2 w-1/3">
                                <img src="" alt="" />
                                <p>...</p>
                            </span>
                        </div>
                    </div>
                </div>
                <div className="border rounded-xl p-3" style={{ gridArea: '3 / 1 / 4 / 3' }}>
                    <h1>Calendar 2025</h1>
                </div>
                <div className="border rounded-xl p-3" style={{ gridArea: '1 / 3 / 2 / 4' }}>
                    <h1>Fixture Schedule</h1>
                </div>
                <div className="border rounded-xl p-3" style={{ gridArea: '2 / 3 / 4 / 4' }}>
                    <h1>Stages</h1>
                    <table>
                        <thead>
                            <tr>
                                <th>Pos.</th>
                                <th>Team</th>
                                <th>Pid</th>
                                <th>Pts</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                LeagueTable.map((item, index) => {

                                    const getPositionChange = function () {
                                        switch (item.position) {
                                            case "up":
                                                return <FaChevronUp className="text-green-500" />
                                            case "equal":
                                                return <FaEquals className="text-gray-500" />
                                            case "down":
                                                return <FaChevronDown className="text-red-500" />
                                            default:
                                                return null
                                        }
                                    }

                                    return (
                                        <tr key={index}>
                                            <td className="flex items-center gap-4">
                                                <p className="w-3">{index + 1}</p>
                                                <span>{getPositionChange()}</span>
                                            </td>
                                            <td>{item.team}</td>
                                            <td>{item.pid}</td>
                                            <td>{item.points}</td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}