"use client";

import { useState } from "react";
import { AddressResponse } from "@/interfaces/AddressResponse";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Banknote, CreditCard, MapPin, Plus } from "lucide-react";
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
import { cn } from "@/lib/utils";

type CheckoutWrapperProps = {
  response: AddressResponse;
  cartId: string;
  userToken: string;
};

export default function CheckoutWrapper({ response, cartId, userToken }: CheckoutWrapperProps) {
  const [innerResponse, setInnerResponse] = useState(response);
  const [selectedAddress, setSelectedAddress] = useState(response.data[0]?._id);
  const [open, setOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");

  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  async function addUserAddress(e?: React.FormEvent) {
    e?.preventDefault();
    try {
      setAdding(true);
      const address = { name, details, phone, city };

      const res = await fetch("https://ecommerce.routemisr.com/api/v1/addresses", {
        method: "POST",
        headers: { token: userToken, "content-type": "application/json" },
        body: JSON.stringify(address),
      }).then((r) => r.json());

      toast.success(res.message);
      setInnerResponse((prev) => ({ ...prev, data: res.data }));
      setName(""); setDetails(""); setCity(""); setPhone("");
      setOpen(false);
    } catch {
      toast.error("Failed to add address");
    } finally {
      setAdding(false);
    }
  }

  async function handleCheckout(cartId: string) {
    const selectedAddressObj = innerResponse.data.find(
      (addr) => addr._id === selectedAddress
    );

    const shippingAddress = {
      details: selectedAddressObj?.details,
      city: selectedAddressObj?.city,
      phone: selectedAddressObj?.phone,
      name: selectedAddressObj?.name,
    };

    setIsCheckingOut(true);

    try {
      if (paymentMethod === "cash") {
        const response = await fetch(
          `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
          {
            method: "POST",
            headers: { token: userToken, "content-type": "application/json" },
            body: JSON.stringify({ shippingAddress }),
          }
        ).then((r) => r.json());

        if (response.status === "success") {
          window.location.href = "/allorders";
        } else {
          toast.error(response.message || "Something went wrong");
        }
      } else {
        const response = await fetch(
          `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
          {
            method: "POST",
            headers: { token: userToken, "content-type": "application/json" },
            body: JSON.stringify({ shippingAddress }),
          }
        ).then((r) => r.json());

        window.location.href = response.session.url;
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsCheckingOut(false);
    }
  }

  const AddressForm = (
    <form className="space-y-4 mt-4" onSubmit={addUserAddress}>
      <div className="space-y-2">
        <Label htmlFor="name">Address Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Home / Work" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="details">Address Details</Label>
        <Input id="details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Street, building..." />
      </div>
      <div className="space-y-2">
        <Label htmlFor="city">City</Label>
        <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Cairo" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01xxxxxxxxx" />
      </div>
      <Button type="submit" className="w-full mt-2" disabled={adding}>
        {adding ? <><Spinner className="w-4 h-4" /> Adding...</> : "Add Address"}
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
              <Button variant="outline" className="gap-2 cursor-pointer">
                <Plus className="w-4 h-4" /> Add Address
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Add New Address</DialogTitle></DialogHeader>
              {AddressForm}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[90%] mx-auto py-10">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <p className="text-3xl font-bold mb-2">Checkout</p>
          <h1 className="text-2xl font-semibold">Choose Delivery Address</h1>
          <p className="text-muted-foreground mt-2">
            Select the address you want to deliver your order to
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="gap-2 cursor-pointer">
              <Plus className="w-4 h-4" /> Add Address
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Add New Address</DialogTitle></DialogHeader>
            {AddressForm}
          </DialogContent>
        </Dialog>
      </div>

      {/* Addresses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {innerResponse.data.map((address) => (
          <AddressCard
            key={address._id}
            address={address}
            userToken={userToken}
            isSelected={selectedAddress === address._id}
            onSelect={() => setSelectedAddress(address._id)}
            onDeleteSuccess={(deletedId) => {
              setInnerResponse((prev) => ({
                ...prev,
                data: prev.data.filter((item) => item._id !== deletedId),
              }));
            }}
          />
        ))}
      </div>

      {/* Payment Method */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold mb-4">Payment method</h3>
        <div className="flex flex-col gap-3 max-w-sm">

          <button
            onClick={() => setPaymentMethod("cash")}
            className={cn(
              "flex items-center gap-3 p-3 border rounded-lg text-left transition-all",
              paymentMethod === "cash" ? "border-black ring-1 ring-black" : "border-gray-200"
            )}
          >
            <div className={cn(
              "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0",
              paymentMethod === "cash" ? "border-black" : "border-gray-300"
            )}>
              {paymentMethod === "cash" && <div className="w-2 h-2 rounded-full bg-black" />}
            </div>
            <Banknote className="w-5 h-5 text-muted-foreground shrink-0" />
            <div>
              <p className="text-sm font-medium">Cash on delivery</p>
              <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
            </div>
          </button>

          <button
            onClick={() => setPaymentMethod("online")}
            className={cn(
              "flex items-center gap-3 p-3 border rounded-lg text-left transition-all",
              paymentMethod === "online" ? "border-black ring-1 ring-black" : "border-gray-200"
            )}
          >
            <div className={cn(
              "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0",
              paymentMethod === "online" ? "border-black" : "border-gray-300"
            )}>
              {paymentMethod === "online" && <div className="w-2 h-2 rounded-full bg-black" />}
            </div>
            <CreditCard className="w-5 h-5 text-muted-foreground shrink-0" />
            <div>
              <p className="text-sm font-medium">Online payment</p>
              <p className="text-xs text-muted-foreground">Pay now with card or wallet</p>
            </div>
          </button>

        </div>
      </div>

      {/* Continue Button */}
      <div className="mt-8 flex justify-end">
        <Button
          size="lg"
          disabled={isCheckingOut}
          className="cursor-pointer"
          onClick={() => handleCheckout(cartId)}
        >
          {isCheckingOut ? (
            <div className="flex items-center gap-2">
              <Spinner className="w-4 h-4" />
              {paymentMethod === "cash" ? "Placing order..." : "Redirecting..."}
            </div>
          ) : (
            paymentMethod === "cash" ? "Place order" : "Continue to payment"
          )}
        </Button>
      </div>

    </div>
  );
}