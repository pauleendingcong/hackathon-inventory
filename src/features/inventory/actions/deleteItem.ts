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
    const { itemName } = item;

    const serializedItem = new Item({
      name: itemName.toString(),
    });

    

    await Item.deleteOne(serializedItem);
  } catch (error) {
    console.log(error);
  }
};
