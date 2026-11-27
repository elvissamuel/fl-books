import { HeroSlideshow } from "@/components/landing/hero-slideshow";
import { getCustomerSession } from "@/infrastructure/auth/customer-session";
import { customerNavProfile } from "@/infrastructure/customers/customer-nav-profile";

export async function LandingHero() {
  const session = await getCustomerSession();
  const customer = session ? await customerNavProfile(session.accessToken) : null;
  return (
    <HeroSlideshow
      signedIn={Boolean(session)}
      pictureUrl={customer?.pictureUrl}
      customerName={customer?.name}
    />
  );
}
