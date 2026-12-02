// Created by: Hanz Patrick Yu
// Description: This component is used to display relevant first app opened information

import ExpiringCard from "./expiring-card";
import UnusedCard from "./unused-card";

export default function Dashboard(){
    // Functions

    return(
        // Frontend

        <main className="flex justify-center items-center space-x-8">
            <ExpiringCard />
            <UnusedCard />
        </main>
    );
}