"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Address } from "@/interfaces/AddressResponse";
type AddressCardProps = {
  address: Address;
  isSelected: boolean;
  onSelect: () => void;
  onDeleteSuccess: (deletedId: string) => void;
  userToken : string;
};

export default function AddressCard({  address,  isSelected,  onSelect,  onDeleteSuccess , userToken}: AddressCardProps) {

  const [Deleting, setDeleting] = useState(false);

  async function removeAddress() {
    setDeleting(true);

    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/addresses/${address._id}`,
        {
          method: "DELETE",
          headers: {
            token: userToken,
          },
        },
      ).then((res) => res.json());

      toast.success(response.message);

      onDeleteSuccess(address._id);
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div
      onClick={onSelect}
      className={cn(
        "relative text-left border rounded-2xl p-5 transition-all duration-200 hover:border-black cursor-pointer",
        isSelected ? "border-black ring-2 ring-black" : "border-gray-200",
      )}
    >
      {/* Address Name */}
      <h2 className="font-semibold text-lg mb-2">{address.name}</h2>

      {/* Address Details */}
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {address.details}
      </p>

      {/* City */}
      <p className="text-sm font-medium">{address.city}</p>

      {/* Phone */}
      <p className="text-sm text-muted-foreground mt-1 mb-5">{address.phone}</p>

      {/* Delete Button */}
      <div className="flex justify-end">
        <Button
          type="button"
          variant={"default"}
          size={"icon"}
          className="cursor-pointer hover:text-red-500"
          disabled={Deleting}
          onClick={(e) => { e.stopPropagation(); 
            removeAddress();}}
           
        >
          {Deleting ? (
            <Spinner className="w-4 h-4" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
