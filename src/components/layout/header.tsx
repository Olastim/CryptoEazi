import { SidebarTrigger } from "@/components/ui/sidebar";
import { AccountButton } from "../account-button";
import { ThemeToggle } from "../theme-toggle";

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 sticky top-0 z-10">
        <div className="flex items-center gap-4">
            <div className="md:hidden">
                <SidebarTrigger />
            </div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">{title}</h1>
        </div>
        <div className="flex items-center gap-4">
            {children}
            <ThemeToggle />
            <AccountButton />
        </div>
    </header>
  );
}
