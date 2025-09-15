"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Library } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/reserve-seat", label: "Reserve a Seat" },
  { href: "/book-resource", label: "Book a Resource" },
  { href: "/my-bookings", label: "My Bookings" },
];

export function MainNav() {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) =>
    navItems.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "transition-colors hover:text-foreground/80",
          pathname === item.href ? "text-foreground" : "text-foreground/60",
          isMobile && "text-lg"
        )}
      >
        {item.label}
      </Link>
    ));

  return (
    <>
      {/* Mobile Nav */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <Link
              href="/"
              className="mb-6 flex items-center space-x-2"
              aria-label="Back to homepage"
            >
              <Library className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">StudySync</span>
            </Link>
            <div className="flex flex-col space-y-3">{renderNavLinks(true)}</div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex md:items-center md:gap-6 text-sm font-medium">
        {renderNavLinks()}
      </nav>
    </>
  );
}
