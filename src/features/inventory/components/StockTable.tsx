//Jan Alfred Violanta
//stock table view along with edit & delete button
"use client";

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
import { Button } from "../../../app/components/ui/button";
import { Pencil } from "lucide-react";
import AddForm from "@/src/features/inventory/components/AddForm";
import DeleteStockButton from "./DeleteStockButton";
import { useState } from "react";
interface Item {
  itemName: string;
  itemQuantity: string;
  itemExpiry: string;
  itemStatus: string;
}

export default function StocksTable({ items }: { items: Item[] }) {
  const [selectedItem, setSelectedItem] = useState({
    itemName: "",
    itemQuantity: "",
    itemExpiry: "",
    itemStatus: "",
  });

  const stocks = items;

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
            <TableCell>{stock.itemName}</TableCell>
            <TableCell>{stock.itemQuantity}</TableCell>
            <TableCell>{stock.itemExpiry}</TableCell>
            <TableCell>{stock.itemStatus}</TableCell>
            <TableCell className="text-right">
              <Dialog>
                <DialogTrigger>
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedItem(stock)}
                  >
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
                  <AddForm mode={"edit"} selectedItem={selectedItem} />
                </DialogContent>
              </Dialog>

              <DeleteStockButton stock={stock} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
