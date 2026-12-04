"use client";

import Icon from "./Icon";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Change color theme"
        className="h-[34px] px-4 transition-all duration-500 ease-in cursor-pointer z-100 flex text-white bg-text gap-2 items-center p-1 text-[14px] font-medium rounded-[32px]"
      >
        Theme
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`h-[34px] transition-all duration-500 ease-in cursor-pointer z-100 flex bg-[#F0F2F5] dark:bg-[#262626] gap-2 pr-[16px] items-center p-1 text-[14px] font-medium rounded-[32px]`}
    >
      <div
        className={`h-[26px] flex bg-text dark:bg-[#fff] items-center justify-center aspect-square rounded-full`}
      >
        <Icon
          label="icon"
          iconUrl={isDark ? "/icons/dark-icon.svg" : "/icons/light-icon.svg"}
          size={16}
        />
      </div>
      <p className="text-text">{isDark ? "Light" : "Dark"}</p>
    </button>
  );
}
