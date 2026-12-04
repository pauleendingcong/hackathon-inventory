// Created by: Hanz Patrick Yu
// Description: This component is used to display items that has been idle for a long time already
"use client";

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

import React from "react"

const oldestItem = {
        name: "Sandwich",
        dateAdded:  new Date("December 17, 1995 03:24:00")
    }

export default function UnusedCard(){
    const [isShowing, setIsShowing] = React.useState(true);
    function handleIgnore(){
        // dismiss
        setIsShowing(false);
    }

    function handleMarkAsDiscard(){
        // mutate data to be marked as discarded
        setIsShowing(false);
    }

    return(
        <Card className="w-full max-w-sm w-[400px] h-[300px] flex justify-center space-y-4">
            <CardHeader>
                <CardTitle>Is this still in the office?</CardTitle>
            </CardHeader>
            { isShowing ? (
            <CardContent>
                <Table>
                    <TableBody>
                        {/* ----------- Items ------------------- */}
                            <TableRow > 
                                <TableCell className="font-medium"> {oldestItem.name} </TableCell>
                                <TableCell> Added {oldestItem.dateAdded.toLocaleDateString()} </TableCell>
                            </TableRow>
                    </TableBody>
                </Table>
                <div className="flex flex-row-reverse">
                        <Button onClick={handleMarkAsDiscard}>Mark as Discarded</Button>
                        <Button onClick={handleIgnore}>Ignore</Button>
                </div>
            </CardContent>
            ) : (
                <div>All items are recent!</div>
            )}
        </Card>
    );
}