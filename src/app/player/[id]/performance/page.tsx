'use client'

import { useParams } from "next/navigation";

export default function SquadFirstTeamPlayerPerformance() {
    const params = useParams();
    const id = params.id as string;

    return (
        <>
            <h1 className="text-2xl font-bold">
                Performance {id}
            </h1>
        </>
    );
}