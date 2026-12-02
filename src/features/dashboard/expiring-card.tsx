// Created by: Hanz Patrick Yu
// Description: This component is used to display urgently expiring goods in the pantry

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Imports

// Export

const expiringMockData = [
    {
        name: "Biscuit",
        daysLeft: 1
    },
    {
        name: "Nuts",
        daysLeft: 5
    },
    {
        name: "Coffee",
        daysLeft: 3
    },
]

export default function ExpiringCard(){

    return(
        <Card className="w-full max-w-sm w-[400px] h-[300px] flex justify-center items-start">
            <CardHeader>
                <CardTitle>Expiring</CardTitle>
            </CardHeader>
            <CardContent>
                {/* Table of atleast 3 items here----------------------------------- */}
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Item</TableHead>
                                <TableHead>Days Left</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {/* ----------- Items ------------------- */}
                            {expiringMockData.map((expiring) => (
                                <TableRow key={expiring.name}>
                                    <TableCell className="font-medium"> {expiring.name} </TableCell>
                                    <TableCell> {expiring.daysLeft } </TableCell>
                                </TableRow>
                                ))}
                        </TableBody>
                    </Table>
            </CardContent>
        </Card>
    );
}