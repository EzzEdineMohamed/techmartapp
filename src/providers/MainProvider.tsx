"use client"
import { SessionProvider } from "next-auth/react";
import React from "react";

type MainProvidersProps = {
  children: React.ReactNode;
};

export default function MainProvider({ children }: MainProvidersProps) {
  return (
    <>
      <SessionProvider> {children} </SessionProvider>
    </>
  );
}
