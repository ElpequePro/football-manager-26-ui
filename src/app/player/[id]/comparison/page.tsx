'use client'

import { useParams } from "next/navigation";

export default function SquadFirstTeamPlayerComparison() {
    const params = useParams();
    const id = params.id as string;

    return (
        <>
            <h1 className="text-2xl font-bold">
                Comparison {id}
            </h1>
        </>
    );
}