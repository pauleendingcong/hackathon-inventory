// Jan Alfred Violanta
// composer for the inventory table
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import StockTable from "@/components/stock-table";

export default async function InventoryTable() {
  return (
    <div className="flex flex-col gap-4 m-8">
      <h1 className="text-2xl font-bold">Stocks</h1>

      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger>
            <Button>
              Add Stock 
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Stock</DialogTitle>
              <DialogDescription>
                Add a new stock to the database.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <StockTable />
    </div>
  );
}