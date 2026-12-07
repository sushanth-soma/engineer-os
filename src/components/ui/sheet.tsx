"use client";

import * as React from "react"
import * as Dialog from "@radix-ui/react-dialog"

import { cn } from "@/lib/utils"

const Sheet = Dialog.Root

const SheetTrigger = Dialog.Trigger

const SheetClose = Dialog.Close

const SheetContent = React.forwardRef<
  React.ElementRef<typeof Dialog.Content>,
  React.ComponentPropsWithoutRef<typeof Dialog.Content> & { side?: "right" | "left" | "top" | "bottom" }
>(({ className, children, side = "right", ...props }, ref) => {
  const sideMap: Record<string, string> = {
    right: "fixed inset-y-0 right-0 z-50 h-full w-full max-w-[32rem] transform transition-none",
    left: "fixed inset-y-0 left-0 z-50 h-full w-full max-w-[32rem] transform transition-none",
    top: "fixed inset-x-0 top-0 z-50 h-full w-full max-w-[32rem] transform transition-none",
    bottom: "fixed inset-x-0 bottom-0 z-50 h-full w-full max-w-[32rem] transform transition-none",
  }
  return (
    <Dialog.Portal>
      <Dialog.Overlay
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
      />
      <Dialog.Content
        ref={ref}
        className={cn(
          "flex flex-col gap-4 bg-background p-6 shadow-lg",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          sideMap[side] ?? sideMap.right,
          className
        )}
        {...props}
      >
        {children}
        <SheetClose className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <span className="sr-only">Close</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </SheetClose>
      </Dialog.Content>
    </Dialog.Portal>
  )
})
SheetContent.displayName = Dialog.Content.displayName

const SheetHeader = ({ className, ...props }: { className?: string; children?: React.ReactNode }) => (
  <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)} {...props} />
)

const SheetFooter = ({ className, ...props }: { className?: string; children?: React.ReactNode }) => (
  <div className={cn("mt-auto flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
)

const SheetTitle = ({ className, ...props }: { className?: string; children?: React.ReactNode }) => (
  <h2 className={cn("text-lg font-semibold", className)} {...props} />
)

const SheetDescription = ({ className, ...props }: { className?: string; children?: React.ReactNode }) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props} />
)

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
