// import { getStocks } from "@/src/features/data/mock-data";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Pencil } from "lucide-react";
import DeleteStockButton from "./delete-stock-button";
import StockForm from "./forms/stock-form";


export default async function StocksTable() {
const stocks = [
    {
        id: 1,
        name: "Biscuit",
        quantity: 1,
        expiry: "10/11/2026",
        status: "consumed"
    },
    {
        id: 1,
        name: "Biscuit",
        quantity: 1,
        expiry: "10/11/2026",
        status: "expired"
    },
    {
        id: 1,
        name: "Biscuit",
        quantity: 1,
        expiry: "10/11/2026",
        status: "disposed"
    },
]

  return (
    <Table>
      <TableCaption>Manage your stocks.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Expiry</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {stocks.map((stock) => (
          <TableRow key={stock.id}>
            <TableCell>{stock.name}</TableCell>
            <TableCell>{stock.quantity}</TableCell>
            <TableCell>{stock.expiry}</TableCell>
            <TableCell>{stock.status}</TableCell>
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
                    {/* <StockForm stock={stock} /> */}
                  </DialogHeader>
                </DialogContent>
              </Dialog>

              {/* <DeleteStockButton stockId={stock.id} /> */}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}