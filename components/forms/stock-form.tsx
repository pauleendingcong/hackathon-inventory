"use client";

import { nullable, z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";

const formSchema = z.object({
  name: z.string(),
  quantity: z.number(),
  expiry: z.date(),
  status: z.string()
});

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
// import { createUser, updateUser } from "@/server/users";
import { Loader2 } from "lucide-react";
// import { toast } from "sonner";
import { useRouter } from "next/navigation";
// import { User } from "@/db/schema";

export default function UserForm({ }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    // defaultValues: {
    //   username: user?.username || "",
    //   email: user?.email || "",
    // },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    try {
    //   const userData = {
    //     ...values,
    //     password: "password123",
    //   };

    // //   if (user) {
    // //     await updateUser({
    // //       ...userData,
    // //       id: user.id,
    // //     });
    // //   } else {
    // //     await createUser(userData);
    // //   }

      form.reset();

      // toast.success(`User ${user ? "updated" : "added"} successfully`);
      router.refresh();
      setIsLoading(false);
    } catch (error) {
      console.error(error);
    //   toast.error(`Failed to ${user ? "update" : "add"} user`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Coffee" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button disabled={isLoading} type="submit">
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            // `${stock ? "Update" : "Add"} Stock`
            "Update"
          )}
        </Button>
      </form>
    </Form>
  );
}