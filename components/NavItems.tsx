"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Companions",
    href: "/companions",
  },
  {
    label: "My Journey",
    href: "/my-journey",
  },
];
const NavItems = () => {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;
  return (
    <div className="flex items-center gap-4">
      {navItems.map((item) => (
        <Link
          href={item.href}
          key={item.label}
          className={cn(isActive(item.href) && "text-primary font-medium")}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};

export default NavItems;
