"use client";

import { useState } from "react";
import { AddressResponse } from "@/interfaces/AddressResponse";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import AddressCard from "./AddressCard";

type CheckoutWrapperProps = {
  response: AddressResponse;
  cartId: string;
  userToken : string;
};

export default function CheckoutWrapper({ response,cartId,userToken }: CheckoutWrapperProps) {
  const [innerResponse, setInnerResponse] = useState(response);
  const [selectedAddress, setSelectedAddress] = useState(response.data[0]?._id);
  const [open, setOpen] = useState(false);
  const [Adding, setAdding] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");

  async function addUserAddress(e?: React.FormEvent) {

    
    e?.preventDefault();

    try {
      setAdding(true);

      const address = { name, details, phone, city };

      const Response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/addresses",
        {
          method: "POST",
          headers: {
            token: userToken,
            "content-type": "application/json",
          },
          body: JSON.stringify(address),
        },
      ).then((res) => res.json());

      toast.success(Response.message);

      setInnerResponse((prev) => ({
        ...prev,
        data: Response.data,
      }));

      setName("");
      setDetails("");
      setCity("");
      setPhone("");

      setOpen(false);
    } catch (error) {
      toast.error("Failed to add address");
    } finally {
      setAdding(false);
    }
  }

  async function handleCheckout(cartId: string) {
    const selectedAddressObj = innerResponse.data.find(
      (addr) => addr._id === selectedAddress,
    );

    setIsCheckingOut(true);

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
      {
        headers: {
          token:userToken,
          "content-type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          shippingAddress: {
            details: selectedAddressObj?.details,
            city: selectedAddressObj?.city,
            phone: selectedAddressObj?.phone,
            name: selectedAddressObj?.name,
          },
        }),
      },
    ).then((res) => res.json());

    location.href = response.session.url;

    setIsCheckingOut(false);
  }

  const AddressForm = (
    <form className="space-y-4 mt-4" onSubmit={addUserAddress}>
      <div className="space-y-2">
        <Label htmlFor="name">Address Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Home / Work"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="details">Address Details</Label>
        <Input
          id="details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Street, building..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="city">City</Label>
        <Input
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Cairo"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="01xxxxxxxxx"
        />
      </div>
      <Button type="submit" className="w-full mt-2" disabled={Adding}>
        {Adding ? (
          <>
            <Spinner className="w-4 h-4" /> Adding...
          </>
        ) : (
          "Add Address"
        )}
      </Button>
    </form>
  );

  if (innerResponse.data.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-[90%] max-w-lg mx-auto text-center border rounded-2xl p-10 bg-white shadow-sm">
          <MapPin className="w-14 h-14 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-2">No address added yet</h2>
          <p className="text-muted-foreground mb-6">
            Please add a delivery address to continue checkout
          </p>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant={"outline"} className="gap-2 cursor-pointer">
                <Plus className="w-4 h-4" />
                Add Address
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Address</DialogTitle>
              </DialogHeader>
              {AddressForm}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[90%] mx-auto py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <p className="text-3xl font-bold mb-2">Checkout Page</p>
          <h1 className="text-2xl font-semibold">Choose Delivery Address</h1>
          <p className="text-muted-foreground mt-2">
            Select the address you want to deliver your order to
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant={"outline"} className="gap-2 cursor-pointer">
              <Plus className="w-4 h-4" />
              Add Address
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Address</DialogTitle>
            </DialogHeader>
            {AddressForm}
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {innerResponse.data.map((address) => (
          <AddressCard
          userToken={userToken}
            key={address._id}
            address={address}
            isSelected={selectedAddress === address._id}
            onSelect={() => setSelectedAddress(address._id)}
            onDeleteSuccess={(deletedId) => {
              setInnerResponse((prev) => ({...prev,
                data: prev.data.filter((item) => item._id !== deletedId),
              }));
            }}
          />
        ))}
      </div>

     

      <div className="mt-8 flex justify-end">
        <Button
          variant={"ghost"}
          disabled={isCheckingOut}
          className="cursor-pointer"
          size={"lg"}
          onClick={() => handleCheckout(cartId)}
        >
          {isCheckingOut ? (
            <div className="flex items-center gap-2">
              <Spinner className="w-4 h-4" />
              Redirecting...
            </div>
          ) : (
            "Continue To Payment"
          )}
        </Button>
      </div>
    </div>
  );
}
