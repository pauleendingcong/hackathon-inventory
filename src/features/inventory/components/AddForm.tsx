"use client";

import { Input } from "@/src/app/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/src/app/components/custom/Field";
import { addItem } from "@/src/features/inventory/actions/addItem";
import { useEffect, useState } from "react";

const AddForm = ({
  mode
}:{
  mode: string
}) => {
  const [item, setItem] = useState({
    itemName: "",
    itemQuantity: "",
    itemExpiry: "",
    itemStatus: "",
  });

  const handleItemChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(mode === 'add'){
      await addItem(item)
    }else if(mode === 'edit'){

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
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="itemQuantity">Item Quantity</FieldLabel>
          <Input
            id="itemQuantity"
            placeholder="2"
            name="itemQuantity"
            onChange={(e) => handleItemChange(e)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="itemExpiry">Expiry Date</FieldLabel>
          <Input
            id="itemExpiry"
            placeholder="2/10/10"
            name="itemExpiry"
            onChange={(e) => handleItemChange(e)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="itemStatus">Status</FieldLabel>
          <Input
            id="itemStatus"
            placeholder="consumed"
            name="itemStatus"
            onChange={(e) => handleItemChange(e)}
          />
        </Field>
        <button className="bg-black text-white p-2 rounded-md">Submit</button>
      </FieldGroup>
    </form>
  );
};

export default AddForm;
