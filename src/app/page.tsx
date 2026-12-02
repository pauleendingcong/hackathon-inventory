import Dashboard from "@/src/features/dashboard/dashboard";
import InventoryTable from "@/src/features/inventory/components/InventoryTable";
export default function Home() {
  return (
    <>
      <Dashboard/>
      <InventoryTable/>
    </>
  );
}
