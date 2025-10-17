'use client'

import { useEffect, useState } from "react";
import { LuSearch, LuX } from "react-icons/lu"

export default function Search() {

    const [searchBar, setSearchBar] = useState("")

    useEffect(() => {
        setSearchBar(document.getElementById("search_bar"))
    });

    return (
        <>
            <form action="" className="flex items-center gap-4 relative focus:outline-none">
                <LuSearch className="absolute left-4" />
                <input type="text" id="search_bar" placeholder="Search..." className="border border-purple-400 p-4 pl-12 pr-14 rounded-lg flex-1" />
                {
                    document.getElementById("search_bar") ?
                        <span className="absolute right-4 bg-gray-700 cursor-pointer hover:bg-gray-800 h-5/10 aspect-square flex items-center justify-center rounded">
                            <LuX />
                        </span>
                        : null
                }
            </form>
            <ul className="hidden">

            </ul>
        </>
    )
}