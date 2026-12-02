//Jan Alfred Violanta
//delete item
import Item from "@/src/schema/Item"

interface Item {
  itemName: string,
  itemQuantity: string,
  itemExpiry: string,
  itemStatus: string,
}

export const deleteItem = async (item: Item) => {
  try {
    const {
      itemName,
    } = item;
    
    const itemToBeDeleted = await Item.deleteOne({
      name: itemName,
    });
    console.log('item deleted', itemToBeDeleted)
    
  } catch (error) {
    console.log(error)
  }
}