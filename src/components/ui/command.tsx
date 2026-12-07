"use client";

import * as React from "react"
import { Command as CMK, CommandEmpty, CommandGroup, CommandItem } from "cmdk"

import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

const Command = React.forwardRef<
  React.ElementRef<typeof CMK>,
  React.ComponentPropsWithoutRef<typeof CMK>
>(({ className, ...props }, ref) => (
  <CMK ref={ref} className={cn("w-full", className)} {...props} />
))
Command.displayName = CMK.displayName

const CommandInput = React.forwardRef<
  React.ElementRef<typeof CMK.Input>,
  React.ComponentPropsWithoutRef<typeof CMK.Input>
>(({ className, ...props }, ref) => (
  <CMK.Input
    ref={ref}
    className={cn(
      "flex h-10 w-full rounded-md border border-input bg-background px-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
))
CommandInput.displayName = CMK.Input.displayName

const CommandList = React.forwardRef<
  React.ElementRef<typeof CMK.List>,
  React.ComponentPropsWithoutRef<typeof CMK.List>
>(({ className, ...props }, ref) => (
  <CMK.List
    ref={ref}
    className={cn("flex flex-col gap-1 p-1 max-h-[300px] overflow-y-auto", className)}
    {...props}
  />
))
CommandList.displayName = CMK.List.displayName

export { Command, CommandInput, CommandList }

export function GlobalCommand() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="text-muted-foreground" aria-label="Open command palette">
          Search
        </button>
      </PopoverTrigger>
      <PopoverContent className="p-0 w-[420px]">
        <Command>
          <CommandInput placeholder="Type a command or search…" />
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup>Navigation</CommandGroup>
          <CommandItem>Dashboard</CommandItem>
          <CommandItem>My Roadmap</CommandItem>
          <CommandItem>My Notes</CommandItem>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
