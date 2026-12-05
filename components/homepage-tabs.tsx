"use client";
import { useRef, useState, type KeyboardEvent } from "react";
export function useAccessibleTabs(count: number) {
  const [active, setActive] = useState(0),
    refs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % count;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index + count - 1) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }
  const register = (index: number, element: HTMLButtonElement | null) => {
    refs.current[index] = element;
  };
  return { active, setActive, register, onKeyDown };
}
