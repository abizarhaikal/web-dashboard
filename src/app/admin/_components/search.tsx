"use client";

import { SearchField } from "@heroui/react";
import { useRef } from "react";

interface PropTypes {
  onSearch: (value: string) => void;
  placeholder?: string;
  defaultValue?: string;
  delay?: number;
}

export default function Search({
  onSearch,
  placeholder,
  defaultValue,
  delay = 500,
}: PropTypes) {
  const timeRef = useRef<NodeJS.Timeout | null>(null);

  function handleChange(value: string) {
    if (timeRef.current) clearTimeout(timeRef.current);

    timeRef.current = setTimeout(() => {
      onSearch(value);
    }, delay);
  }
  return (
    <SearchField
      className="w-[258px]"
      onChange={handleChange}
      onClear={() => onSearch("")}
      defaultValue={defaultValue}
      variant="secondary"
    >
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder={placeholder} />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}
