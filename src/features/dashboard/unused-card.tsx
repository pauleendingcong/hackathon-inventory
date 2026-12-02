// Created by: Hanz Patrick Yu
// Description: This component is used to display items that has been idle for a long time already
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

import { Button } from "@/components/ui/button"

export default function UnusedCard(){

    const oldestItem = {
        name: "Sandwich",
        dateAdded:  new Date("December 17, 1995 03:24:00")
    }

    return(
        <Card className="w-full max-w-sm w-[400px] h-[300px] flex justify-center space-y-4">
            <CardHeader>
                <CardTitle>Is this still in the office?</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        {/* ----------- Items ------------------- */}
                        {/* {expiringMockData.map((expiring) => ( */}
                            <TableRow >
                                <TableCell className="font-medium"> {oldestItem.name} </TableCell>
                                <TableCell> Added {oldestItem.dateAdded.toLocaleDateString()} </TableCell>
                            </TableRow>
                            {/* ))} */}
                    </TableBody>
                </Table>
                <div className="flex flex-row-reverse">
                        <Button>Mark as Discarded</Button>
                        <Button>Ignore</Button>
                </div>
            </CardContent>
        </Card>
    );
}