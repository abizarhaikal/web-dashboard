"use client";

import { Button } from "@heroui/react";
import { FiPlus } from "react-icons/fi";

interface PropTypes {
  title: string;
  description: string;
  action: () => void;
  textButton: string;
}

export default function AppBar({
  title,
  description,
  action,
  textButton,
}: PropTypes) {
  return (
    <div className="w-full mx-auto">
      <div className="flex flex-row justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-md text-muted mt-2">{description}</p>
        </div>
        <Button
          onPress={action}
          size="lg"
          className="text-white px-4 py-2 rounded-lg bg-[#1B4F88] shadow-md"
        >
          <FiPlus />
          {textButton}
        </Button>
      </div>
    </div>
  );
}
