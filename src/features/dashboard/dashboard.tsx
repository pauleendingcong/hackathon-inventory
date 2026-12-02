// Created by: Hanz Patrick Yu
// Description: This component is used to display relevant first app opened information

import ExpiringCard from "./expiring-card";
import MonthlyUsageCard from "./monthly-usage-card";
import UnusedCard from "./unused-card";

export default function Dashboard(){
    // Functions

    return(
        // Frontend

        <main className="flex justify-center items-center space-x-8 my-8">
            <MonthlyUsageCard />
            <ExpiringCard />
            <UnusedCard />
        </main>
    );
}