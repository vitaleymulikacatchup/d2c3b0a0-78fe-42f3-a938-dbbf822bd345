"use client"
import { ThemeProvider } from "@/providers/ThemeProvider";

export default function HomePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
    >
      <div className="min-h-screen">
        {/* No content sections provided in plan.sections */}
      </div>
    </ThemeProvider>
  );
}