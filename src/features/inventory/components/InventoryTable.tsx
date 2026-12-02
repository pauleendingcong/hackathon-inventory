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
import AddForm from "@/src/features/inventory/components/AddForm";

export default async function Home() {
  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto p-4 md:p-24">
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
              {/* form */}
              <AddForm />
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <StockTable />
    </div>
  );
}