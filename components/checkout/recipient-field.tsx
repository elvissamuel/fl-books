"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function RecipientField({
  label,
  icon: Icon,
  value,
  placeholder,
  inputMode,
  readOnly,
  onChange,
}: {
  label: string;
  icon: LucideIcon;
  value: string;
  placeholder: string;
  inputMode?: "tel";
  readOnly: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-[13px] text-[#1c1f24]">{label}</span>
      <span
        className={cn(
          "mt-1.5 flex h-11 items-center gap-2 rounded-[5px] border border-[#ebebeb] px-3 text-[#b0b6bf]",
          readOnly && "bg-[#f5f6f8]",
        )}
      >
        <Icon className="size-4" strokeWidth={1.75} />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          readOnly={readOnly}
          className={cn(
            "h-full w-full bg-transparent text-[14px] text-[#1c1f24] outline-none placeholder:text-[#b0b6bf]",
            readOnly && "cursor-default text-[#6b7280]",
          )}
        />
      </span>
    </label>
  );
}
