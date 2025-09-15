import Link from "next/link";
import { Library } from "lucide-react";
import { MainNav } from "@/components/layout/main-nav";
import { UserNav } from "@/components/layout/user-nav";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link
          href="/"
          className="mr-6 flex items-center space-x-2"
          aria-label="Back to homepage"
        >
          <Library className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-foreground">StudySync</span>
        </Link>
        <MainNav />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <UserNav />
        </div>
      </div>
    </header>
  );
}
