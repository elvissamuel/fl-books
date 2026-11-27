import { AccountMenu } from "@/components/auth/account-menu";
import { BrandMark } from "@/components/brand/brand-mark";
import { CartButton } from "@/components/cart/cart-button";
import { MobileNavMenu } from "@/components/navigation/mobile-nav-menu";
import { CustomerNotificationBell } from "@/components/notifications/customer-notification-bell";
import { getCustomerSession } from "@/infrastructure/auth/customer-session";
import { customerNavProfile } from "@/infrastructure/customers/customer-nav-profile";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "About Author", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export async function StoreHeader({
  active = "Books",
  sticky = false,
}: {
  active?: string | null;
  sticky?: boolean;
}) {
  const session = await getCustomerSession();
  const customer = session ? await customerNavProfile(session.accessToken) : null;

  const header = (
    <header
      className={cn(
        "z-40 flex h-[100px] items-center justify-between bg-white px-6 sm:px-10 lg:px-[60px]",
        sticky ? "fixed inset-x-0 top-0 shadow-[0_1px_0_#ebebeb]" : "relative",
      )}
    >
      <BrandMark trimmed />
      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex" aria-label="Primary">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={cn(
              "text-[16px] font-medium",
              link.label === active ? "text-[#111111]" : "text-[#111111]/80 hover:text-[#111111]",
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4 sm:gap-5">
        <MobileNavMenu active={active ?? undefined} />
        <CartButton className="hidden text-[#1c1f24] md:inline-block" />
        {session ? <CustomerNotificationBell /> : null}
        {session ? <AccountMenu pictureUrl={customer?.pictureUrl} name={customer?.name} /> : null}
      </div>
    </header>
  );

  if (!sticky) {
    return header;
  }

  return (
    <>
      <div className="h-[100px]" aria-hidden="true" />
      {header}
    </>
  );
}
