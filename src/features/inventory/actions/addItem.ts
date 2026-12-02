import Item from "@/src/schema/Item"

interface Item {
  itemName: string,
  itemQuantity: string,
  itemExpiry: string,
  itemStatus: string,
}

export const addItem = async (item: Item) => {
  try {
    const {
      itemName,
      itemQuantity,
      itemExpiry,
      itemStatus
    } = item;
    
    const itemToBeInserted = await Item.create({
      name: itemName,
      quantity: itemQuantity,
      expiry: itemExpiry,
      status: itemStatus
    });
    console.log('item inserted', itemToBeInserted)
    
  } catch (error) {
    console.log(error)
  }
}