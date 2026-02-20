"use client";
import { NAV_ITEMS } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DropdownMenuItem } from "./ui/dropdown-menu";

function NavItems({ inDropdown }: { inDropdown?: boolean }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col sm:flex-row gap-x-4 ">
      {NAV_ITEMS.map(({ title, route }) =>
        inDropdown ? (
          <DropdownMenuItem key={title}>
            <Link
              href={route}
              className={`${pathname.startsWith(route) && "text-gray-100"} hover:text-yellow-400 transition-colors`}
            >
              {title}
            </Link>
          </DropdownMenuItem>
        ) : (
          <li key={title}>
            <Link
              href={route}
              className={`${pathname.startsWith(route) && "text-gray-100"} hover:text-yellow-400 transition-colors`}
            >
              {title}
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

export default NavItems;
