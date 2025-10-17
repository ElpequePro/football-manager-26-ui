'use client'

import { useParams } from "next/navigation";

export default function SquadFirstTeamPlayerCareer() {
    const params = useParams();
    const id = params.id as string;

    return (
        <>
            <h1 className="text-2xl font-bold">
                Career {id}
            </h1>
        </>
    );
}