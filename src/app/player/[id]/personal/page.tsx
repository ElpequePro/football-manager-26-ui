'use client'

import { useParams } from "next/navigation";

export default function SquadFirstTeamPlayerPersonal() {
    const params = useParams();
    const id = params.id as string;

    return (
        <>
            <h1 className="text-2xl font-bold">
                Personal {id}
            </h1>
        </>
    );
}