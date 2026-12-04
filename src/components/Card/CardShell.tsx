import type { ReactNode } from "react";

export const cardShellVariant = {
  book: "flex h-auto min-h-56 w-full flex-row items-center gap-6 rounded-2xl border-4 border-accent bg-sidebar p-6 shadow-lg",
  block: "relative isolate flex flex-col gap-3 rounded-2xl border-4 border-accent p-4 before:absolute before:inset-0 before:-z-10 before:rounded-xl before:bg-accent before:opacity-40 before:content-['']",
} as const;

export type CardShellVariant = keyof typeof cardShellVariant;

interface CardShellProps {
  children: ReactNode;
  onFormOpen: () => void;
  variant: CardShellVariant;
}

function CardShell({ children, onFormOpen, variant }: CardShellProps) {
  return (
    <article onClick={onFormOpen} className={cardShellVariant[variant]}>
      {children}
    </article>
  );
}

export default CardShell;
