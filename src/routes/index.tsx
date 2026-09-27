import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarDays,
  FileCheck2,
  Handshake,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  Square,
  UsersRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroVilla from "@/assets/hero-villa.jpg";
import aboutInterior from "@/assets/about-interior.jpg";
import listingVilla from "@/assets/listing-villa.jpg";
import listingApartment from "@/assets/listing-apartment.jpg";
import listingResidence from "@/assets/listing-residence.jpg";
import cityImage from "@/assets/bengaluru-city.jpg";
import ctaInterior from "@/assets/cta-interior.jpg";
import logo from "@/assets/shah-mark.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JP Real Estate | Find Your Dream Home in Bengaluru" },
      {
        name: "description",
        content:
          "Discover rental homes, commercial spaces and properties for sale in Bengaluru with JP Real Estate. Trust, Value, Commitment.",
      },
      { property: "og:title", content: "JP Real Estate | Find Your Dream Home in Bengaluru" },
      {
        property: "og:description",
        content:
          "Explore quality homes in Bengaluru with trusted real estate guidance from JP Real Estate.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const properties = [
  {
    title: "Modern 3 BHK Villa",
    location: "Kammanahalli, Bengaluru",
    price: "₹ 75,000",
    suffix: "/ month",
    beds: "3 BHK",
    area: "2,400 Sq.Ft",
    type: "Villa",
    intent: "Rent",
    image: listingVilla,
    tag: "For Rent",
    budget: 75000,
  },
  {
    title: "Premium 2 BHK Home",
    location: "Keerthi Layout, Bengaluru",
    price: "₹ 45,000",
    suffix: "/ month",
    beds: "2 BHK",
    area: "1,200 Sq.Ft",
    type: "Apartment",
    intent: "Rent",
    image: listingApartment,
    tag: "For Rent",
    budget: 45000,
  },
  {
    title: "Elegant 3 BHK Residence",
    location: "St. Thomas Town, Bengaluru",
    price: "₹ 1.80 Cr",
    suffix: "",
    beds: "3 BHK",
    area: "1,850 Sq.Ft",
    type: "Apartment",
    intent: "Buy",
    image: listingResidence,
    tag: "For Sale",
    budget: 18000000,
  },
];

const nav = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Properties", href: "#properties" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];
const services = [
  {
    icon: Home,
    title: "Residential Properties",
    text: "Find the best rental homes and villas in prime locations like Kammanahalli, St Thomas Town and across Bengaluru.",
  },
  {
    icon: Building2,
    title: "Commercial Properties",
    text: "Buy, lease or sell prime commercial and residential properties with expert guidance and market insights.",
  },
  {
    icon: UsersRound,
    title: "Property Consulting",
    text: "Personalized advice grounded in trust and value to help you make informed real estate decisions.",
  },
  {
    icon: Settings,
    title: "Reliable Service & Management",
    text: "Hassle-free, reliable property management and end-to-end documentation support for owners and tenants.",
  },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex shrink-0 items-center gap-2" aria-label="JP Real Estate home">
      <img src={logo} alt="" className="h-11 w-11 object-contain" width={44} height={44} />
      <span
        className={`font-display text-[26px] font-bold uppercase leading-none sm:text-[29px] ${light ? "text-primary-foreground" : "text-deep"}`}
      >
        <span className={light ? "text-light-teal" : "text-primary"}>JP</span> Real Estate
      </span>
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [intent, setIntent] = useState("Buy");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("All Types");
  const [bhk, setBhk] = useState("Any");
  const [budget, setBudget] = useState("Any Budget");
  const [searched, setSearched] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<(typeof properties)[number] | null>(
    null,
  );
  const [formSent, setFormSent] = useState(false);

  const filtered = properties.filter((p) => {
    if (!searched) return true;
    return (
      p.intent === intent &&
      (!location || p.location.toLowerCase().includes(location.toLowerCase())) &&
      (type === "All Types" || p.type === type) &&
      (bhk === "Any" || p.beds.startsWith(bhk)) &&
      (budget === "Any Budget" ||
        (budget === "Under ₹50,000" && p.budget < 50000) ||
        (budget === "₹50,000–₹1,00,000" && p.budget >= 50000 && p.budget <= 100000) ||
        (budget === "₹1 Cr+" && p.budget >= 10000000))
    );
  });

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Property enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nProperty type: ${data.get("propertyType")}\nRequirement: ${data.get("requirement")}\nMessage: ${data.get("message")}`,
    );
    window.location.href = `mailto:jprealestateblr@gmail.com?subject=${subject}&body=${body}`;
    setFormSent(true);
  }

  return (
    <div id="home" className="overflow-x-hidden bg-background">
      <header className="relative z-30 bg-background shadow-sm">
        <div className="site-container flex h-[76px] items-center justify-between gap-4">
          <Brand />
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {nav.map((item, i) => (
              <a
                className={`nav-link text-[13px] font-semibold ${i === 0 ? "active" : ""}`}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <Button variant="outline" size="sm" asChild>
              <a href="tel:+919620530630">
                <Phone /> +91 9620530630
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href="#properties">View Properties</a>
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav
            className="absolute left-0 right-0 top-full border-t border-border bg-background px-5 py-4 shadow-lg lg:hidden"
            aria-label="Mobile navigation"
          >
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-border py-3 text-sm font-semibold last:border-0"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-2">
              <a
                href="tel:+919620530630"
                className="flex items-center gap-2 text-sm font-medium text-primary"
              >
                <Phone size={16} /> +91 9620530630
              </a>
              <a
                href="tel:+919739958860"
                className="flex items-center gap-2 text-sm font-medium text-primary"
              >
                <Phone size={16} /> +91 9739958860
              </a>
            </div>
          </nav>
        )}
      </header>

      <section className="relative flex min-h-[540px] items-center overflow-hidden md:min-h-[580px]">
        <img
          src={heroVilla}
          alt="Contemporary Bengaluru villa illuminated at dusk"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
          width={1536}
          height={1024}
        />
        <div className="hero-shade absolute inset-0" />
        <div className="site-container relative z-10 pb-10 pt-10 md:pb-20">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.28em] text-primary-foreground">
            JP Real Estate
          </p>
          <h1 className="max-w-[630px] font-display text-[49px] font-bold leading-[.98] text-primary-foreground sm:text-[70px] md:text-[82px]">
            Find Your
            <br />
            <span className="text-light-teal">Dream Home.</span>
          </h1>
          <p className="mt-5 max-w-[480px] text-[16px] leading-relaxed text-primary-foreground/90 md:text-lg">
            Trust • Value • Commitment. Trusted real estate guidance for residential &amp;
            commercial properties in Bengaluru.
          </p>
          <div className="mt-7 grid max-w-[490px] grid-cols-3 gap-3 text-primary-foreground">
            <div className="flex items-center gap-2 text-[11px] font-medium leading-tight sm:text-[13px]">
              <MapPin className="shrink-0 text-light-teal" size={22} />
              Trusted
              <br />
              Local Guidance
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium leading-tight sm:text-[13px]">
              <ShieldCheck className="shrink-0 text-light-teal" size={22} />
              Verified
              <br />
              Properties
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium leading-tight sm:text-[13px]">
              <UsersRound className="shrink-0 text-light-teal" size={22} />
              Reliable
              <br />
              Service
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="#properties">
                Explore Properties <ArrowRight />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-deep"
              asChild
            >
              <a href="tel:+919620530630">
                <Phone /> Talk to an Expert
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-11 mb-16 md:-mt-16 md:mb-24">
        <div className="site-container rounded bg-background p-4 shadow-xl md:p-5">
          <div className="flex items-end gap-0">
            <span className="rounded-t bg-background px-4 py-2 text-sm font-bold text-primary">
              Find Your Home
            </span>
            <div className="ml-1 flex overflow-hidden rounded-t bg-muted">
              <Button
                variant="ghost"
                size="sm"
                className={intent === "Buy" ? "bg-secondary text-primary" : "text-muted-foreground"}
                onClick={() => setIntent("Buy")}
              >
                Buy
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={
                  intent === "Rent" ? "bg-secondary text-primary" : "text-muted-foreground"
                }
                onClick={() => setIntent("Rent")}
              >
                Rent
              </Button>
            </div>
          </div>
          <form
            className="grid gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_.8fr_1fr_auto] lg:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              setSearched(true);
              document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <label className="min-w-0 text-xs font-semibold">
              Location
              <div className="relative mt-2">
                <MapPin size={15} className="absolute left-3 top-[15px] text-muted-foreground" />
                <input
                  className="form-control has-icon"
                  placeholder="Kammanahalli, St. Thomas Town, Bengaluru"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </label>
            <label className="min-w-0 text-xs font-semibold">
              Property Type
              <select
                className="form-control mt-2"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option>All Types</option>
                <option>Apartment</option>
                <option>Villa</option>
              </select>
            </label>
            <label className="min-w-0 text-xs font-semibold">
              BHK
              <select
                className="form-control mt-2"
                value={bhk}
                onChange={(e) => setBhk(e.target.value)}
              >
                <option>Any</option>
                <option>2 BHK</option>
                <option>3 BHK</option>
              </select>
            </label>
            <label className="min-w-0 text-xs font-semibold">
              Budget
              <select
                className="form-control mt-2"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option>Any Budget</option>
                <option>Under ₹50,000</option>
                <option>₹50,000–₹1,00,000</option>
                <option>₹1 Cr+</option>
              </select>
            </label>
            <Button type="submit" className="h-11 sm:col-span-2 lg:col-span-1">
              <Search /> Search Homes
            </Button>
          </form>
        </div>
      </div>

      <main>
        <section
          id="about"
          className="site-container grid scroll-mt-20 gap-10 pb-20 md:grid-cols-[.88fr_1.12fr] md:items-center md:gap-14"
        >
          <div>
            <p className="section-kicker">About JP Real Estate</p>
            <h2 className="section-title mt-2">
              Real Estate, <span className="text-primary">Made Simple.</span>
            </h2>
            <p className="mt-5 max-w-[510px] text-[15px] leading-[1.8] text-muted-foreground">
              JP Real Estate provides expert property consulting and real estate services tailored
              to buyers, sellers and tenants in Bengaluru. Built on Trust, Value and Commitment,
              with deep local market knowledge in Kammanahalli, St Thomas Town and across Bengaluru,
              we help you find the right property with ease, transparency and personalized support.
            </p>
            <Button className="mt-6" asChild>
              <a href="#why-us">
                Learn More <ArrowRight />
              </a>
            </Button>
          </div>
          <div>
            <div className="relative">
              <img
                src={aboutInterior}
                alt="Bright Bengaluru apartment living room"
                loading="lazy"
                width={1024}
                height={768}
                className="h-[260px] w-full object-cover sm:h-[340px]"
              />
              <div className="absolute right-0 top-0 bg-background px-5 py-4 text-sm font-medium leading-snug shadow-md sm:px-7 sm:py-6">
                Your Trusted
                <br />
                Real Estate Partner
                <br />
                in Bengaluru
                <div className="mt-2 h-1 w-12 bg-primary" />
              </div>
            </div>
            <div className="grid grid-cols-4 divide-x divide-border pt-5 text-center text-[11px] font-semibold leading-snug sm:text-[13px]">
              <span>
                1, 2 &amp; 3 BHK
                <br />
                Homes
              </span>
              <span>
                Premium
                <br />
                Locations
              </span>
              <span>
                Rental &amp; Sale
                <br />
                Options
              </span>
              <span>
                End to End
                <br />
                Support
              </span>
            </div>
          </div>
        </section>

        <section id="properties" className="site-container scroll-mt-20 pb-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Featured Properties</p>
              <h2 className="section-title mt-2">Featured Homes in Bengaluru</h2>
            </div>
            <a
              href="#search-again"
              onClick={(e) => {
                e.preventDefault();
                setSearched(false);
                setLocation("");
                setType("All Types");
                setBhk("Any");
                setBudget("Any Budget");
              }}
              className="flex items-center gap-2 text-sm font-bold text-primary"
            >
              View All Properties <ArrowRight size={16} />
            </a>
          </div>
          {searched && (
            <p className="mb-4 text-sm text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "home" : "homes"} found for{" "}
              {intent.toLowerCase()}.{" "}
              <a
                href="#search-again"
                className="font-bold text-primary underline"
                onClick={(e) => {
                  e.preventDefault();
                  setSearched(false);
                  setLocation("");
                  setType("All Types");
                  setBhk("Any");
                  setBudget("Any Budget");
                }}
              >
                Clear search
              </a>
            </p>
          )}
          {filtered.length ? (
            <div className="grid gap-5 md:grid-cols-3">
              {filtered.map((p) => (
                <article className="property-card overflow-hidden rounded" key={p.title}>
                  <div className="relative h-[225px] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-0 top-0 bg-deep px-3 py-2 text-[11px] font-semibold text-primary-foreground">
                      {p.tag}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-[25px] font-bold leading-none">{p.title}</h3>
                    <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin size={14} className="text-primary" />
                      {p.location}
                    </p>
                    <p className="mt-3 font-display text-2xl font-bold">
                      {p.price}
                      <span className="font-sans text-xs font-medium text-primary">
                        {" "}
                        {p.suffix}
                      </span>
                    </p>
                    <div className="mt-4 grid grid-cols-3 divide-x divide-border border-t border-border pt-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BedDouble size={15} />
                        {p.beds}
                      </span>
                      <span className="flex items-center justify-center gap-1">
                        <Square size={14} />
                        {p.area}
                      </span>
                      <span className="flex items-center justify-end gap-1">
                        <Home size={14} />
                        {p.type}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      className="mt-4 w-full"
                      onClick={() => setSelectedProperty(p)}
                    >
                      View Details <ArrowRight />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-border px-6 py-14 text-center">
              <p className="font-display text-2xl font-bold">No matching homes right now</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a different location or budget, or get in touch for more options.
              </p>
              <Button className="mt-5" asChild>
                <a href="#contact">
                  Ask Us About Homes <ArrowRight />
                </a>
              </Button>
            </div>
          )}
        </section>

        <section id="services" className="site-container scroll-mt-20 pb-20">
          <div className="mb-6 flex items-end justify-between gap-3">
            <div>
              <p className="section-kicker">Our Services</p>
              <h2 className="section-title mt-2">Our Real Estate Services</h2>
            </div>
            <a
              href="#contact"
              className="hidden items-center gap-2 text-sm font-bold text-primary sm:flex"
            >
              Enquire About Services <ArrowRight size={16} />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <article
                className="flex min-h-[224px] flex-col border border-border p-5"
                key={s.title}
              >
                <s.icon
                  className="mb-4 text-primary"
                  size={32}
                  fill="currentColor"
                  fillOpacity={0.12}
                />
                <h3 className="font-display text-[24px] font-bold leading-none">{s.title}</h3>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary"
                >
                  Learn More <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="why-us"
          className="site-container grid scroll-mt-20 gap-8 pb-20 md:grid-cols-[.36fr_.64fr] md:gap-10"
        >
          <div className="relative min-h-[260px]">
            <img
              src={cityImage}
              alt="Residential neighborhood and skyline in Bengaluru"
              loading="lazy"
              width={1024}
              height={768}
              className="h-full min-h-[260px] w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-primary px-5 py-4 font-display text-[22px] font-bold leading-[1.05] text-primary-foreground">
              Local Knowledge.
              <br />
              Better Opportunities.
            </div>
          </div>
          <div>
            <p className="section-kicker">Why JP Real Estate</p>
            <h2 className="section-title mt-2">
              Why Choose <span className="text-primary">JP Real Estate?</span>
            </h2>
            <p className="mt-3 max-w-[700px] text-sm leading-relaxed text-muted-foreground">
              With years of experience in the Bengaluru real estate market, we are committed to
              providing reliable, transparent and client-focused services built on trust, value, and
              commitment.
            </p>
            <div className="mt-6 grid gap-x-7 gap-y-6 sm:grid-cols-2">
              {[
                {
                  icon: MapPin,
                  title: "Local Bengaluru Expertise",
                  text: "In-depth knowledge of Kammanahalli, St. Thomas Town, Keerthi Layout and surrounding areas.",
                },
                {
                  icon: UsersRound,
                  title: "Personalized Guidance",
                  text: "Solutions tailored to your unique needs and goals.",
                },
                {
                  icon: BadgeCheck,
                  title: "Quality Properties",
                  text: "Verified and well-maintained residential & commercial properties.",
                },
                {
                  icon: FileCheck2,
                  title: "Transparent Process",
                  text: "Clear communication and honest dealings at every step.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <item.icon
                    className="mt-1 shrink-0 text-primary"
                    size={26}
                    fill="currentColor"
                    fillOpacity={0.12}
                  />
                  <div>
                    <h3 className="text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container pb-20">
          <p className="section-kicker">Our Process</p>
          <h2 className="section-title mt-2">A Simpler Way to Find Your Property</h2>
          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Search,
                title: "Tell Us What You Need",
                text: "Share your preferences, location and budget.",
              },
              {
                icon: Home,
                title: "Shortlist Properties",
                text: "We show you the best matching options.",
              },
              {
                icon: CalendarDays,
                title: "Schedule a Visit",
                text: "Visit your preferred properties at your convenience.",
              },
              {
                icon: Handshake,
                title: "Move Forward With Confidence",
                text: "Get expert support till you finalize your property.",
              },
            ].map((step, i) => (
              <div className="relative text-center" key={step.title}>
                <div className="relative mb-4 flex items-center justify-center">
                  <span className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  {i < 3 && (
                    <span className="absolute left-[55%] top-1/2 hidden w-full border-t border-primary/50 lg:block" />
                  )}
                </div>
                <step.icon size={27} className="mx-auto mb-3 text-deep" />
                <h3 className="text-sm font-bold">{step.title}</h3>
                <p className="mx-auto mt-1 max-w-[220px] text-[13px] leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative min-h-[240px] overflow-hidden">
          <img
            src={ctaInterior}
            alt="Apartment overlooking Bengaluru at dusk"
            loading="lazy"
            width={1536}
            height={640}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="cta-shade absolute inset-0" />
          <div className="site-container relative py-10 text-primary-foreground">
            <p className="text-[11px] font-bold uppercase tracking-[.15em]">
              Your Next Home Awaits
            </p>
            <h2 className="mt-2 font-display text-[36px] font-bold leading-none sm:text-[43px]">
              Looking for the Right Home in Bengaluru?
            </h2>
            <p className="mt-3 text-sm text-primary-foreground/90">
              Let JP Real Estate help you find a property that matches your needs.
            </p>
            <Button className="mt-5" asChild>
              <a href="#contact">
                Speak With JP Real Estate <ArrowRight />
              </a>
            </Button>
          </div>
        </section>

        <section
          id="contact"
          className="site-container grid scroll-mt-20 gap-8 py-16 lg:grid-cols-[1fr_1fr_.75fr]"
        >
          <div>
            <p className="section-kicker">Get in Touch</p>
            <h2 className="section-title mt-2">
              Contact <span className="text-primary">JP Real Estate</span>
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              We are here to help you with all your real estate needs. Reach out to us for
              residential and commercial properties, rentals, sales, or expert consultation in
              Bengaluru.
            </p>
            <div className="mt-6 space-y-5 text-sm">
              <a
                className="flex items-start gap-4"
                href="https://maps.google.com/?q=No+87+St+Thomas+Post+Keerthi+Layout+Kammanahalli+Bengaluru+560084"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin className="shrink-0 text-primary" size={22} />
                <span>
                  No 87, St. Thomas Post, Keerthi Layout,
                  <br />
                  St Thomas Town, Heerti Layout, Kammanahalli,
                  <br />
                  Bengaluru, Karnataka 560084
                </span>
              </a>
              <div className="flex flex-col gap-2">
                <a className="flex items-center gap-4 font-semibold" href="tel:+919620530630">
                  <Phone className="text-primary" size={22} />
                  +91 9620530630
                </a>
                <a className="flex items-center gap-4 font-semibold" href="tel:+919739958860">
                  <Phone className="text-primary" size={22} />
                  +91 9739958860
                </a>
              </div>
              <a
                className="flex items-center gap-4 break-all"
                href="mailto:jprealestateblr@gmail.com"
              >
                <Mail className="shrink-0 text-primary" size={22} />
                jprealestateblr@gmail.com
              </a>
            </div>
          </div>
          <div className="border border-border p-5 shadow-sm">
            <h3 className="mb-4 font-display text-xl font-bold">Send Us an Enquiry</h3>
            <form onSubmit={submitEnquiry} className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold">
                Full Name *
                <input name="name" required placeholder="Your Name" className="form-control mt-2" />
              </label>
              <label className="text-xs font-semibold">
                Phone Number *
                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="+91 96205 30630"
                  className="form-control mt-2"
                />
              </label>
              <label className="text-xs font-semibold">
                Property Type
                <select name="propertyType" className="form-control mt-2">
                  <option value="Not specified">Select</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Commercial</option>
                </select>
              </label>
              <label className="text-xs font-semibold">
                Requirement
                <select name="requirement" className="form-control mt-2">
                  <option>Buy</option>
                  <option>Rent</option>
                  <option>Sell</option>
                  <option>Consultation</option>
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">
                Message
                <textarea
                  name="message"
                  placeholder="Tell us about your requirements..."
                  rows={3}
                  className="form-control mt-2 py-3"
                />
              </label>
              <Button type="submit" className="h-11 sm:col-span-2">
                Send Enquiry <ArrowRight />
              </Button>
              {formSent && (
                <p role="status" className="text-xs text-primary sm:col-span-2">
                  Your email app should open with your enquiry ready to send.
                </p>
              )}
            </form>
          </div>
          <div className="min-h-[300px] overflow-hidden border border-border">
            <iframe
              title="Map of Kammanahalli, Bengaluru"
              className="h-full min-h-[300px] w-full"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.6250%2C13.0000%2C77.6500%2C13.0200&layer=mapnik&marker=13.0098%2C77.6378"
            />
          </div>
        </section>
      </main>

      <footer className="bg-deep text-primary-foreground">
        <div className="site-container grid gap-10 py-11 md:grid-cols-[1.45fr_.75fr_.85fr_1.1fr]">
          <div>
            <Brand light />
            <p className="mt-4 max-w-[250px] text-[12px] leading-relaxed text-primary-foreground/70">
              Your trusted real estate partner in Bengaluru. Built on Trust, Value, and Commitment.
              We provide quality residential and commercial properties, expert consultation and
              end-to-end support.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
            {nav.map((item) => (
              <a
                href={item.href}
                key={item.label}
                className="block py-1 text-xs text-primary-foreground/70 hover:text-light-teal"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">Our Services</h3>
            {services.map((item) => (
              <a
                href="#services"
                key={item.title}
                className="block py-1 text-xs text-primary-foreground/70 hover:text-light-teal"
              >
                {item.title}
              </a>
            ))}
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">Contact Us</h3>
            <p className="flex gap-2 text-xs leading-relaxed text-primary-foreground/70">
              <MapPin size={16} className="shrink-0" />
              No 87, St. Thomas Post, Keerthi Layout, St Thomas Town, Heerti Layout, Kammanahalli,
              Bengaluru, Karnataka 560084
            </p>
            <div className="mt-3 space-y-2">
              <a href="tel:+919620530630" className="flex items-center gap-2 text-xs">
                <Phone size={16} />
                +91 9620530630
              </a>
              <a href="tel:+919739958860" className="flex items-center gap-2 text-xs">
                <Phone size={16} />
                +91 9739958860
              </a>
            </div>
            <a
              href="mailto:jprealestateblr@gmail.com"
              className="mt-3 flex items-center gap-2 break-all text-xs"
            >
              <Mail size={16} className="shrink-0" />
              jprealestateblr@gmail.com
            </a>
          </div>
        </div>
        <div className="border-t border-primary-foreground/15">
          <div className="site-container flex flex-wrap justify-between gap-3 py-4 text-[11px] text-primary-foreground/60">
            <span>© {new Date().getFullYear()} JP Real Estate. All rights reserved.</span>
            <span>Made for finding home in Bengaluru.</span>
          </div>
        </div>
      </footer>

      {selectedProperty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep/75 p-4"
          role="presentation"
          onMouseDown={() => setSelectedProperty(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProperty.title} details`}
            onMouseDown={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[670px] overflow-auto bg-background shadow-2xl"
          >
            <div className="relative">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="aspect-[16/9] w-full object-cover"
                width={1024}
                height={768}
              />
              <Button
                size="icon"
                variant="secondary"
                className="absolute right-3 top-3"
                aria-label="Close property details"
                onClick={() => setSelectedProperty(null)}
              >
                <X />
              </Button>
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                {selectedProperty.tag}
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold">{selectedProperty.title}</h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} />
                {selectedProperty.location}
              </p>
              <p className="mt-4 font-display text-3xl font-bold">
                {selectedProperty.price}
                <span className="font-sans text-sm font-medium text-primary">
                  {" "}
                  {selectedProperty.suffix}
                </span>
              </p>
              <div className="mt-5 flex flex-wrap gap-5 border-y border-border py-4 text-sm">
                <span className="flex items-center gap-2">
                  <BedDouble size={17} />
                  {selectedProperty.beds}
                </span>
                <span className="flex items-center justify-center gap-2">
                  <Square size={17} />
                  {selectedProperty.area}
                </span>
                <span className="flex items-center justify-end gap-2">
                  <Home size={17} />
                  {selectedProperty.type}
                </span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Interested in this home? Contact JP Real Estate for availability and a visit.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild>
                  <a
                    href={`mailto:jprealestateblr@gmail.com?subject=${encodeURIComponent(`Enquiry about ${selectedProperty.title}`)}`}
                  >
                    <Mail /> Enquire Now
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="tel:+919620530630">
                    <Phone /> Call Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
