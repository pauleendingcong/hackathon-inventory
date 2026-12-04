// Jan Alfred Violanta
// composer for the inventory table
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/app/components/ui/dialog";
import { Button } from "@/src/app/components/ui/button";
import StockTable from "@/src/features/inventory/components/StockTable";
import AddForm from "@/src/features/inventory/components/AddForm";
import StockTableServer from "@/src/features/inventory/components/StockTableServer";
import {Input} from "@/src/app/components/ui/input";

export default function InventoryTable() {
  return (
    <div className="flex flex-col gap-4 mx-8 ml-38 mr-38">
      <h1 className="text-2xl font-bold">Stocks</h1>
      <div className="flex justify-between">
        <Dialog>
          <Input className="max-w-100"/>
          <DialogTrigger>
            <Button>Add Stock</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Stock</DialogTitle>
              <DialogDescription>
                Add a new stock to the database.
              </DialogDescription>
              {/* form */}
              <AddForm />
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <StockTableServer />
    </div>
  );
}
