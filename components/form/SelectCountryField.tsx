"use client";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Controller } from "react-hook-form";
import { countries, getCountryCode } from "countries-list";
import { getEmojiFlag } from "countries-list";
import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

function SelectCountryField({
  name,
  label,
  control,
  error,
  required,
}: CountrySelectProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="form-label">
        {label}
      </Label>
      <Controller
        name={name}
        control={control}
        rules={{
          required: required ? "Please Select a country" : false,
        }}
        render={({ field }) => (
          <>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="country-select-trigger"
                >
                  {field.value != "" ? (
                    <span className="flex items-center gap-2">
                      <span>{getEmojiFlag(getCountryCode(field.value))}</span>
                      {field.value}
                    </span>
                  ) : (
                    "Select your country..."
                  )}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                className="w-full p-0 bg-gray-800 border-gray-600"
              >
                <Command className="bg-gray-800 border-gray-800">
                  <CommandInput
                    placeholder="Search for your country..."
                    className="country-select-input"
                  />
                  <CommandEmpty className="country-select-empty">
                    No results found.
                  </CommandEmpty>
                  <CommandList className="max-h-60 bg-gray-800 scrollbar-hide-default scrollbar">
                    {Object.entries(countries).map(([key, country]) => {
                      return (
                        <CommandItem
                          key={key}
                          onSelect={() => {
                            field.onChange(country.name);
                            setOpen(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4 text-yellow-500",
                              field.value === country.name
                                ? "opacity-100"
                                : "opacity-0",
                            )}
                          />
                          <span className="flex items-center gap-2">
                            <span>{getEmojiFlag(key)}</span>
                            {country.name}
                          </span>
                        </CommandItem>
                      );
                    })}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </>
        )}
      />

      {error && <p className="text-red-500 text-sm">{error.message}</p>}
      <p className="text-xs text-gray-500">
        Helps us show market data and news relevant to you.
      </p>
    </div>
  );
}

export default SelectCountryField;
