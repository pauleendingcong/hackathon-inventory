// Pauleen Dingcong
// Created Stock Table Server

import StocksTable from "@/src/features/inventory/components/StockTable";
import Item from "@/src/schema/Item";

export default async function StockTableServer() {
  const getItems = async () => {
    try {
      const data = await Item.find();
      console.log(data)
      if(!data){
        console.log('Items not found')
      }else{
        return data;
      }
    } catch (error) {
      console.log(error)
    }
  }

  const items = await getItems();
  let serialized = [];

  if(items && items?.length>0){
    serialized = items.map(item=>({
      itemName: item.name,
      itemQuantity: item.quantity,
      itemExpiry: item.expiry,
      itemStatus: item.status
    }))
  }

  return (
    <StocksTable items={serialized}/>
  )
}