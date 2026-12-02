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

export const addItem = async (item: Item) => {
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
    })

    await serializedItem.save()
    
  } catch (error) {
    console.log(error)
  }
}