//Jan Alfred Violanta
//stock table view along with edit & delete button
import {
  Table,
  TableBody,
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
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Pencil } from "lucide-react";
import AddForm from "@/src/features/inventory/components/AddForm";
import DeleteStockButton from "./delete-stock-button";

export default async function StocksTable() {
const stocks = [
    {
        id: "1",
        name: "Biscuit a",
        quantity: "1",
        expiry: "10/11/2026",
        status: "consumed"
    },
    {
        id: "2",
        name: "Biscuit aa",
        quantity: "1",
        expiry: "10/11/2026",
        status: "expired"
    },
    {
        id: "3",
        name: "Biscuit aaa",
        quantity: "1",
        expiry: "10/11/2026",
        status: "disposed"
    },
]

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
                      <DialogDescription>
                        Edit your current stock.
                      </DialogDescription>
                  </DialogHeader>
                  {/* To be editted to be editting stock */}
                  <AddForm/>
                </DialogContent>
              </Dialog>

              <DeleteStockButton stockId={stock.id} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}