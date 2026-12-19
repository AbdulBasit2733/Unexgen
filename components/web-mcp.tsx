"use client";

import { useEffect } from "react";
import { tools } from "@/lib/agent-tools";

type Context = {
  registerTool(
    tool: (typeof tools)[number],
    options: { signal: AbortSignal },
  ): void;
  unregisterTool?(name: string): void;
};

export function WebMCP() {
  useEffect(() => {
    const context =
      (document as Document & { modelContext?: Context }).modelContext ??
      (navigator as Navigator & { modelContext?: Context }).modelContext;
    if (!context?.registerTool) return;
    const controller = new AbortController();
    const registered: string[] = [];
    for (const tool of tools) {
      try {
        context.registerTool(tool, { signal: controller.signal });
        registered.push(tool.name);
      } catch {
        console.warn("WebMCP registration unavailable for", tool.name);
      }
    }
    return () => {
      controller.abort();
      for (const name of registered) context.unregisterTool?.(name);
    };
  }, []);
  return null;
}
