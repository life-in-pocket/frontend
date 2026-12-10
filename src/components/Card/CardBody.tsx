import type { ReactNode } from "react";

function CardBody({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      {children}
    </div>
  );
}

export default CardBody;
