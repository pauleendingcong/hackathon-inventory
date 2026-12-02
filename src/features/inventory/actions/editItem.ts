// Pauleen Dingcong
// Add edit item action

'use server'

import Item from "@/src/schema/Item"

interface Item {
  itemName: string,
  itemQuantity: string,
  itemExpiry: string,
  itemStatus: string,
}

interface ItemDB {
  name: string,
  quantity: string,
  expiry: string,
  status: string,
}

export const editItem = async (item: Item) => {
  try {
    const {
      itemName,
      itemQuantity,
      itemExpiry,
      itemStatus
    } = item;
    
    const serializedItem = new Item({
      name: itemName.toString(),
      quantity: itemQuantity.toString(),
      expiry: itemExpiry.toString(),
      status: itemStatus.toString()
    });

    const filter = {name: serializedItem.name};

    await Item.findByIdAndUpdate(filter, serializedItem);

  
    
  } catch (error) {
    console.log(error)
  }
}