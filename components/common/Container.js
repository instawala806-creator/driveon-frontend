import { cn } from "@/lib/utils";

export default function Container({ className, children, as: Tag = "div", size = "default" }) {
  const widths = {
    default: "max-w-[1280px]",
    wide: "max-w-[1440px]",
    narrow: "max-w-[960px]",
    prose: "max-w-[760px]",
  };

  return (
    <Tag className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", widths[size], className)}>
      {children}
    </Tag>
  );
}
