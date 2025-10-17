'use client'

import { useEffect, useState } from "react"
import Search from "./Search"
import { FaBookBookmark, FaChevronDown, FaGear, FaMessage, FaPen, FaShirt, FaTrophy } from "react-icons/fa6"
import { FaExternalLinkAlt, FaSearch } from "react-icons/fa"
import { LuGlobe } from "react-icons/lu"
import "./NavBar.css"
import { usePathname, useRouter } from "next/navigation"
import { BiLinkExternal } from "react-icons/bi"

export default function NavBar() {

    const route = useRouter()
    const pathname = usePathname()

    const [navPathname, setNavPathname] = useState(pathname)

useEffect(() => {
    console.log(pathname)
}, [pathname])

    const topArray = ["Portal", "Squad", "Recruitment", "Match Day", "Club", "Career"]
    const bottomArray = [
        ['Overview', 'Messages', 'Calendar', 'News Site', 'Fixture Schedule', 'Stages [link]', 'Opposition Report', 'More'],
        ['Overview', 'First Team', 'Training [link]', 'Medical Center [link]', 'Atmosphere [link]', 'Squad Feedback [link]', 'Internationals', 'More'],
        ['Overview', 'Player Database', 'Player Recommendations', 'Recruitment Focuses', 'Shortlists', 'Squad Planner', 'Transfer Activity D...'],
        ['Overview', 'Match Squad', 'Tactics', 'Set Pieces', 'Penalties [link]', 'Opposition Instructions [link]', 'Data Hub', 'More'],
        ['Overview', 'Club Site', 'Club Vision', 'Performance Feedback [link]', 'Staff [link]', 'Finances [link]', 'Facilities [link]', 'More'],
        ['Overview', 'My Profile [link]', 'My Contract [link]', 'My Badges [link]', 'My Relationships [link]', 'My History [link]', 'Managerial Stats [link]', 'More'],
    ]

    const [topTitle, setTopTitle] = useState(topArray[0])
    const [bottomLinks, setBottomLinks] = useState(bottomArray[0])

    const handleLinks = (index: number) => {
        setTopTitle(topArray[index])
        setBottomLinks(bottomArray[index])
    }

    return (
        <nav className="flex w-full h-32">
            <section>
                <div></div>
                <img src="" alt="" />
                <div>
                    <ul className="flex h-18">
                        {topArray.map((item, index) => (
                            <li key={index} onClick={() => handleLinks(index)} className="bg-gray-700 hover:bg-gray-800 flex items-center justify-center px-4 py-2 cursor-pointer gap-3">
                                <p className="text-xl">{item}</p>
                                <FaChevronDown className="text-sm" />
                            </li>
                        ))}
                    </ul>
                    <ul className="flex h-14">
                        {
                            bottomLinks.map((item, index) => {
                                if (item.includes('[link]')) {
                                    const name = item.split(' [link]')[0]

                                    return (
                                        <li key={index} onClick={() => route.push(`/${topTitle.replaceAll(' ', '-').toLowerCase()}/${name.replaceAll(' ', '-').toLowerCase()}`)} className="px-4 py-2 cursor-pointer bg-gray-700 hover:bg-gray-800 flex items-center justify-center gap-2">
                                            <p>{name}</p>
                                            <BiLinkExternal />
                                        </li>
                                    )
                                } else if (item === "More") {
                                    return (
                                        <li key={index} onClick={() => route.push(`/${topTitle.replaceAll(' ', '-').toLowerCase()}/${item.replaceAll(' ', '-').toLowerCase()}`)} className="px-4 py-2 cursor-pointer bg-gray-700 hover:bg-gray-800 flex items-center justify-center gap-2">
                                            <p>{item}</p>
                                            <FaChevronDown className="text-sm" />
                                        </li>
                                    )
                                } else {
                                    return (
                                        <li key={index} onClick={() => route.push(`/${topTitle.replaceAll(' ', '-').toLowerCase()}/${item !== 'Overview' ? item.replaceAll(' ', '-').toLowerCase() : ''}`)} className="px-4 py-2 cursor-pointer bg-gray-700 hover:bg-gray-800 flex items-center justify-center">
                                            <p>{item}</p>
                                        </li>
                                    )
                                }
                            })
                        }
                    </ul>
                </div>
            </section>
            <section className="fixed right-3 top-3 flex flex-col items-end">
                {/* <Search /> */}
                <div className="flex gap-8 items-center justify-end">
                    <ul className="border rounded-lg flex items-center gap-5 p-3 w-fit">
                        <li className="flex items-center gap-2"><FaSearch />Search</li>
                        <li><LuGlobe /></li>
                        <li><FaBookBookmark /></li>
                        <li>N/A</li>
                        <li><FaPen /></li>
                        <li><FaGear /></li>
                    </ul>
                    <div className="border rounded-lg w-fit px-3">
                        <p className="text-lg">4 Jan 2026</p>
                        <div className="flex items-center gap-2">
                            <p className="w-1/2 text-center">Sun</p>
                            <span className="w-1/2 text-center text-purple-500">16:00</span>
                        </div>
                    </div>
                    <button id="continue" className="border cursor-pointer w-60 text-left py-3 px-5 rounded-lg text-lg">Continue</button>
                </div>
                <div className="flex gap-3 items-center justify-end">
                    <p className="flex items-center gap-2">Bookmarks<FaChevronDown /></p>
                    <ul className="flex items-center gap-5 py-5">
                        <li><FaMessage /></li>
                        <li><FaShirt /></li>
                        <li>N/A</li>
                        <li></li>
                        <li>N/A</li>
                        <li><FaTrophy /></li>
                    </ul>
                </div>
            </section>
        </nav>
    )
}