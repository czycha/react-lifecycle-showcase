import { useLocation } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { repeat } from "@/lib/repeat";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

const PARTS = 4;

export function Nav() {
  const { pathname } = useLocation();
  const nextRoute = (() => {
    if (pathname === "/") {
      return "/1";
    }
    const lastPart = pathname.split("/").pop() ?? "";
    const parsedLastPart = parseInt(lastPart);
    if (Number.isNaN(parsedLastPart)) {
      return;
    }
    if (parsedLastPart + 1 > PARTS) {
      return;
    }
    return `/${parsedLastPart + 1}`;
  })();
  const previousRoute = (() => {
    if (pathname === "/") {
      return;
    }
    const lastPart = pathname.split("/").pop() ?? "";
    const parsedLastPart = parseInt(lastPart);
    if (Number.isNaN(parsedLastPart)) {
      return;
    }

    if (parsedLastPart - 1 === 0) {
      return "/";
    }
    return `/${parsedLastPart - 1}`;
  })();
  return (
    <Pagination>
      <PaginationContent>
        {previousRoute && (
          <PaginationItem>
            <PaginationPrevious to={previousRoute} />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationLink to="/" isActive={pathname === "/"}>
            <Home />
          </PaginationLink>
        </PaginationItem>
        {repeat(PARTS, (index) => (
          <PaginationItem key={`i:${index}`}>
            <PaginationLink
              to={`/${index + 1}`}
              isActive={pathname === `/${index + 1}`}
            >
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}
        {nextRoute && (
          <PaginationItem>
            <PaginationNext to={nextRoute} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
