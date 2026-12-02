'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/src/app/components/custom/Field'
import { Calendar } from '@/src/app/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/src/app/components/ui/popover'
import { ChevronDownIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const AddForm = () => {
  const [item, setItem] = useState({
    itemName: '',
    itemQuantity: '',
    itemExpiry: '',
    itemStatus: ''
  });

  const handleItemChange = (e) => {
    setItem({...item, [e.target.name]: e.target.value});
    
  }

  useEffect(()=>{
    console.log(item)
  },[item])

  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="itemName">Item Name</FieldLabel>
        <Input id="itemName" placeholder="Bread" name='itemName' onChange={(e)=>handleItemChange(e)}/>
      </Field>
      <Field>
        <FieldLabel htmlFor="itemQuantity">Item Quantity</FieldLabel>
        <Input id="itemQuantity" placeholder="2" name='itemQuantity' onChange={(e)=>handleItemChange(e)}/>
      </Field>
      <Field>
        <FieldLabel htmlFor="itemExpiry">Expiry Date</FieldLabel>
        <Input id="itemExpiry" placeholder="2/10/10" name='itemExpiry' onChange={(e)=>handleItemChange(e)}/>
      </Field>
      <Field>
        <FieldLabel htmlFor="itemStatus">Status</FieldLabel>
        <Input id="itemStatus" placeholder="consumed" name='itemStatus' onChange={(e)=>handleItemChange(e)}/>
      </Field>
      <Button type="submit">Submit</Button>
    </FieldGroup>
  )
}

export default AddForm