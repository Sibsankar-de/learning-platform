import React from "react";

export const RadioInput = ({
  id,
  name,
  value,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; name: string; value: string }) => {
  return (
    <input
      id={id}
      type="radio"
      name={name}
      value={value}
      className={`
        appearance-none
        w-5 h-5
        rounded-full
        border-2 border-gray-400
        checked:border-[var(--primary)]
        checked:bg-[var(--primary)]
        flex items-center justify-center
        relative
      `}
      {...props}
    />
  );
};
