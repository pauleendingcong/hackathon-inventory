// Pauleen Dingcong
// Created add form component

"use client";

import { Input } from "@/src/app/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/src/app/components/custom/Field";
import { addItem } from "@/src/features/inventory/actions/addItem";
import { useEffect, useState } from "react";
import { editItem } from "@/src/features/inventory/actions/editItem";

interface Item {
  itemName: string;
  itemQuantity: string;
  itemExpiry: string;
  itemStatus: string;
}

const AddForm = ({
  mode = 'add',
  selectedItem
}:{
  mode?: string,
  selectedItem?: Item
}) => {

  const [item, setItem] = useState({
    itemName: selectedItem?.itemName ?? '',
    itemQuantity: selectedItem?.itemQuantity ?? '',
    itemExpiry: selectedItem?.itemExpiry ?? '',
    itemStatus: selectedItem?.itemStatus ?? '',
  });

  const handleItemChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(mode === 'add'){
      await addItem(item);  
    }else{
      await editItem(item);
    }
  };

  useEffect(() => {
    console.log(item);
  }, [item]);

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="itemName">Item Name</FieldLabel>
          <Input
            id="itemName"
            placeholder="Bread"
            name="itemName"
            onChange={(e) => handleItemChange(e)}
            value={item.itemName}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="itemQuantity">Item Quantity</FieldLabel>
          <Input
            id="itemQuantity"
            placeholder="2"
            name="itemQuantity"
            onChange={(e) => handleItemChange(e)}
            value={item.itemQuantity}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="itemExpiry">Expiry Date</FieldLabel>
          <Input
            id="itemExpiry"
            placeholder="2/10/10"
            name="itemExpiry"
            onChange={(e) => handleItemChange(e)}
            value={item.itemExpiry}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="itemStatus">Status</FieldLabel>
          <Input
            id="itemStatus"
            placeholder="consumed"
            name="itemStatus"
            onChange={(e) => handleItemChange(e)}
            value={item.itemStatus}
          />
        </Field>
        <button className="bg-black text-white p-2 rounded-md">Submit</button>
      </FieldGroup>
    </form>
  );
};

export default AddForm;
