import type { ReactNode } from "react";

/** Section heading. Use <em> inside for the single italic turn of phrase. */
export function EditorialHeading({
  as: Tag = "h2",
  level = "h2",
  id,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  level?: "h2" | "h3";
  id?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className={level}>
      {children}
    </Tag>
  );
}
