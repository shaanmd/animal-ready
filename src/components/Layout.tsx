import { Link, useLocation } from "react-router-dom";
import {
  Home,
  AlertTriangle,
  Activity,
  Phone,
  BookOpen,
  ShoppingBag,
} from "lucide-react";
import { SpeciesToggle } from "./SpeciesToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/emergency", label: "Emergency", icon: AlertTriangle },
  { to: "/vitals", label: "Vitals", icon: Activity },
  { to: "/contacts", label: "Contacts", icon: Phone },
  { to: "/resources", label: "Resources", icon: BookOpen },
  { to: "/shop", label: "Shop", icon: ShoppingBag },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between gap-4 max-w-5xl mx-auto px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-xs font-bold">VA</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-heading font-bold text-primary text-lg leading-none">
                Animal Ready
              </span>
              <p className="text-[10px] text-muted-foreground leading-none">
                by Vet Align
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === to
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </nav>

          {/* Species toggle */}
          <SpeciesToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 container max-w-5xl mx-auto px-4 py-6 pb-24 md:pb-6">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background">
        <div className="grid grid-cols-6 h-16">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors",
                pathname === to
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
