//Jan Alfred Violanta
//stock table view along with edit & delete button
'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/app/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/src/app/components/ui/dialog";
import { Button } from "../ui/button";
import { Pencil } from "lucide-react";
import AddForm from "@/src/features/inventory/components/AddForm";
import DeleteStockButton from "./delete-stock-button";
import { useEffect } from "react";

interface ItemType{
  name: string,
  quantity: string,
  expiry: string,
  status: string
}

export default async function StocksTable({
  items
}:{
  items: any[]
}) {
  interface Item {
    itemName: string;
    itemQuantity: string;
    itemExpiry: string;
    itemStatus: string;
  }

  const itemOne: Item = {
    itemName: "Biscuit a",
    itemQuantity: "1",
    itemExpiry: "10/11/2026",
    itemStatus: "consumed",
  };

  const stocks = [itemOne];

  useEffect(()=>{
    
  },[items])

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Name</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Expiry</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {stocks.map((stock) => (
          <TableRow key={stock.itemName}>
            <TableCell>{stock.itemQuantity}</TableCell>
            <TableCell>{stock.itemExpiry}</TableCell>
            <TableCell>{stock.itemStatus}</TableCell>
            <TableCell className="text-right">
              <Dialog>
                <DialogTrigger>
                  <Button variant="ghost">
                    <Pencil className="size-4" />
                  </Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Stock</DialogTitle>
                    <DialogDescription>
                      Edit your current stock.
                    </DialogDescription>
                  </DialogHeader>
                  {/* To be editted to be editting stock */}
                  <AddForm />
                </DialogContent>
              </Dialog>

              {/* <DeleteStockButton stock={stock} /> */}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
