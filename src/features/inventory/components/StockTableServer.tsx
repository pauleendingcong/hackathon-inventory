import StocksTable from "@/src/app/components/custom/stock-table";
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
  console.log(items)

  return (
    <StocksTable items={items}/>
  )
}