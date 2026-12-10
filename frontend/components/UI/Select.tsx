"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { FaChevronDown, FaCheck } from "react-icons/fa";

/* ================= CONTEXT ================= */

type SelectContextType = {
  value: string;
  setValue: (val: string) => void;
  open: boolean;
  setOpen: (val: boolean) => void;
};

const SelectContext = createContext<SelectContextType | null>(null);

const useSelect = () => {
  const context = useContext(SelectContext);
  if (!context) throw new Error("Select components must be used inside Select");
  return context;
};

/* ================= ROOT ================= */

function Select({
  children,
  value,
  onChange,
}: {
  children: ReactNode;
  value: string;
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <SelectContext.Provider
      value={{ value, setValue: onChange, open, setOpen }}
    >
      <div ref={ref} className="relative w-full">
        {children}
      </div>
    </SelectContext.Provider>
  );
}

/* ================= TRIGGER ================= */

function SelectTrigger({ children }: { children: ReactNode }) {
  const { open, setOpen } = useSelect();

  return (
    <div
      onClick={() => setOpen(!open)}
      className={cn(
        "w-full h-10 px-3 flex rounded-xl items-center justify-between",
        "border rounded-md bg-input-background text-sm cursor-pointer",
        "border-border focus-within:ring-2 focus-within:ring-primary/30",
      )}
    >
      {children}
      <FaChevronDown
        className={cn(
          "text-muted-foreground transition-transform",
          open && "rotate-180",
        )}
      />
    </div>
  );
}

/* ================= VALUE ================= */

function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value } = useSelect();

  return (
    <span className={cn(!value && "text-muted-foreground rounded-xl")}>
      {value || placeholder || "Select..."}
    </span>
  );
}

/* ================= CONTENT ================= */

function SelectContent({ children }: { children: ReactNode }) {
  const { open } = useSelect();

  if (!open) return null;

  return (
    <div className="absolute font-normal mt-2 w-full bg-white border border-border rounded-xl shadow-md z-50 max-h-60 overflow-x-hidden overflow-y-auto">
      {children}
    </div>
  );
}

/* ================= ITEM ================= */

function SelectItem({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const { value: selectedValue, setValue, setOpen } = useSelect();

  return (
    <div
      onClick={() => {
        setValue(value);
        setOpen(false);
      }}
      className={cn(
        "px-3 py-2 m-2 rounded-xl text-sm font-normal cursor-pointer flex items-center justify-between",
        "hover:bg-accent",
        selectedValue === value && "bg-accent font-medium",
      )}
    >
      {children}

      {selectedValue === value && <FaCheck className="text-primary text-xs" />}
    </div>
  );
}

/* ================= EXPORT ================= */

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem };
