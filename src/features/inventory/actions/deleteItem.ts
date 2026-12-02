//Jan Alfred Violanta
//delete item
"use server";
import Item from "@/src/schema/Item";

interface Item {
  itemName: string;
  itemQuantity: string;
  itemExpiry: string;
  itemStatus: string;
}

export const deleteItem = async (item: Item) => {
  try {
    const { itemName, itemQuantity, itemExpiry, itemStatus } = item;

    const serializedItem = new Item({
      name: itemName.toString(),
      quantity: itemQuantity.toString(),
      expiry: itemExpiry.toString(),
      status: itemStatus.toString(),
    });

    await Item.deleteOne(serializedItem);
  } catch (error) {
    console.log(error);
  }
};
