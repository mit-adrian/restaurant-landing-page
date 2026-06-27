import Image from 'next/image'

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['Menu', 'Events', 'Gallery', 'About', 'Contact']

const DISHES = [
  {
    name: 'Lumpia with Sauce',
    image: '/images/dish-1.png',
    price: '$12',
    desc: 'Lorem ipsum dolor sit, consectetur adipiscing elit, sed do eiusmod tempor',
  },
  {
    name: 'Fish and Veggie',
    image: '/images/dish-3.png',
    price: '$12',
    desc: 'Lorem ipsum dolor sit, consectetur adipiscing elit, sed do eiusmod tempor',
  },
  {
    name: 'Tofu Chili',
    image: '/images/dish-5.png',
    price: '$12',
    desc: 'Lorem ipsum dolor sit, consectetur adipiscing elit, sed do eiusmod tempor',
  },
  {
    name: 'Egg and Cucumber',
    image: '/images/dish-4.png',
    price: '$12',
    desc: 'Lorem ipsum dolor sit, consectetur adipiscing elit, sed do eiusmod tempor',
  },
]

const CHECK_ITEMS = [
  'Lorem ipsum dolor sit amet, consectetur',
  'Lorem ipsum dolor sit amet, consectetur',
  'Lorem ipsum dolor sit amet, consectetur',
]

const TESTIMONIALS = [
  {
    name: 'Ama Ampomah',
    role: 'CEO & Founder Inc',
    image: '/images/person-1.png',
    quote:
      'Lorem ipsum dolor sit amet consectetur. Tortor massa nisl quam sit. Vitae congue ultrices neque penatibus mi in quisque. Leo in cursus enim magnis ante. Proin iaculis platea ipsum sagittis ac eu aliquam quis. Ornare tincidunt tempus semper.',
  },
  {
    name: 'Kweku Annan',
    role: 'CEO & Founder Inc',
    image: '/images/person-2.png',
    quote:
      'Lorem ipsum dolor sit amet consectetur. Tortor massa nisl quam sit. Vitae congue ultrices neque penatibus mi in quisque. Leo in cursus enim magnis ante. Proin iaculis platea ipsum sagittis ac eu aliquam quis. Ornare tincidunt tempus semper.',
  },
]

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function LogoMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden>
      <circle cx="22" cy="22" r="21" stroke="#EA6D27" strokeWidth="2" />
      <path d="M15 16v12M15 22h8M23 16v12" stroke="#EA6D27" strokeWidth="2" strokeLinecap="round" />
      <path d="M29 16c0 0-2 2.5-2 6s2 6 2 6" stroke="#EA6D27" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 12.5L9.5 17L19 8" stroke="#EA6D27" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

// ─── Shared components ────────────────────────────────────────────────────────

function ActionButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <button className="bg-dark text-white font-david font-medium text-xl px-8 py-[13px] shadow-card hover:opacity-90 transition-opacity whitespace-nowrap">
        Menu
      </button>
      <button className="bg-primary text-white font-david font-medium text-xl px-6 py-[13px] shadow-card hover:opacity-90 transition-opacity whitespace-nowrap">
        Book a table
      </button>
    </div>
  )
}

function SocialLinks({ size = 45 }: { size?: number }) {
  const dim = `w-[${size}px] h-[${size}px]`
  return (
    <div className="flex items-center gap-4">
      {[
        { Icon: FacebookIcon, label: 'Facebook' },
        { Icon: InstagramIcon, label: 'Instagram' },
        { Icon: TwitterIcon, label: 'Twitter' },
      ].map(({ Icon, label }) => (
        <a
          key={label}
          href="#"
          aria-label={label}
          className={`w-[${size}px] h-[${size}px] rounded-full border border-dark flex items-center justify-center text-dark hover:bg-dark hover:text-white transition-colors`}
        >
          <Icon />
        </a>
      ))}
    </div>
  )
}

function Checklist() {
  return (
    <ul className="flex flex-col gap-5">
      {CHECK_ITEMS.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-0.5 shrink-0">
            <CheckIcon />
          </span>
          <p className="text-muted text-[15px] leading-[21px]">{item}</p>
        </li>
      ))}
    </ul>
  )
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px] h-[91px] flex items-center justify-between gap-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <LogoMark />
          <span className="font-david font-bold text-xl text-dark">Restoran</span>
        </a>

        {/* Nav links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-dark text-base leading-[29px] hover:text-primary transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA button */}
        <button className="shrink-0 bg-primary text-white font-david font-medium text-xl px-7 py-[17px] shadow-card hover:opacity-90 transition-opacity">
          Book a table
        </button>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-[91px]">
      {/* Decorative concentric rings (Figma ellipses at negative offsets) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-220px] top-[-130px] w-[1200px] h-[1200px] rounded-full border border-dark/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-170px] top-[-50px] w-[960px] h-[960px] rounded-full border border-dark/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-120px] top-[-30px] w-[960px] h-[960px] rounded-full border border-dark/20"
      />

      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px] flex flex-col lg:flex-row items-center gap-12 min-h-[calc(100vh-91px)] py-16 lg:py-0">
        {/* Left: copy */}
        <div className="flex-1 lg:pt-[200px] lg:pb-24 order-2 lg:order-1">
          <h1 className="font-david font-bold text-dark text-[48px] md:text-[60px] lg:text-[70px] leading-[1.03] mb-8 max-w-[510px]">
            We provide the best food for you
          </h1>
          <p className="text-muted text-base leading-[29px] mb-10 max-w-[376px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          <ActionButtons className="mb-14" />

          {/* Social row */}
          <div className="flex items-center gap-6">
            {[
              { Icon: FacebookIcon, label: 'Facebook' },
              { Icon: InstagramIcon, label: 'Instagram' },
              { Icon: TwitterIcon, label: 'Twitter' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-[45px] h-[45px] rounded-full border border-dark flex items-center justify-center text-dark hover:bg-dark hover:text-white transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Right: images */}
        <div className="relative flex-1 flex justify-center lg:justify-end order-1 lg:order-2 mt-10 lg:mt-0">
          {/* Main hero image – tall rounded rect (Figma: 516×712) */}
          <div className="relative w-[280px] sm:w-[380px] lg:w-[516px] aspect-[516/712] rounded-[28px] overflow-hidden bg-[#D9D9D9] shadow-card-strong">
            <Image
              src="/images/hero-food.png"
              alt="Delicious food served at Restoran"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Overlapping round dish (Figma: dish-2 at bottom-left of hero image, ~364×364) */}
          <div className="absolute bottom-[-40px] left-[0px] lg:left-[-20px] w-[140px] sm:w-[200px] lg:w-[280px] aspect-square rounded-2xl overflow-hidden shadow-card-strong border-4 border-white">
            <Image
              src="/images/dish-2.png"
              alt="Featured dish"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function DishesSection() {
  return (
    <section id="menu" className="relative py-24 bg-white">
      {/* Subtle dark wash matching Figma's 5% dark overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dark opacity-[0.05]" />

      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px] relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="font-david font-bold text-dark text-[40px] md:text-[52px] lg:text-[60px] leading-[65px]">
            Our Special Dishes
          </h2>
          <p className="text-muted text-base leading-[29px] max-w-[376px] mx-auto mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-y-20 gap-x-6 lg:gap-x-8 justify-items-center">
          {DISHES.map((dish) => (
            <FoodCard key={dish.name} {...dish} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FoodCard({
  name,
  image,
  price,
  desc,
}: {
  name: string
  image: string
  price: string
  desc: string
}) {
  return (
    <div className="relative flex flex-col items-center w-[265px]">
      {/* Circular food image – overlaps card top */}
      <div className="relative z-10 w-[207px] h-[207px] rounded-full overflow-hidden shadow-card">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>

      {/* Price badge – top-right (Figma: x=197 y=47 in card group) */}
      <div className="absolute top-[47px] right-0 z-20 w-[54px] h-[54px] rounded-full bg-dark flex items-center justify-center shadow-card-strong">
        <span className="text-white font-bold text-sm leading-none">{price}</span>
      </div>

      {/* Card body – sits 105px behind image top */}
      <div className="-mt-[105px] w-[265px] min-h-[309px] bg-white shadow-card rounded-2xl pt-[130px] pb-6 px-4 text-center">
        <h3 className="font-david font-bold text-dark text-xl leading-[26px] mb-3">{name}</h3>
        <p className="text-muted text-[15px] leading-[26px]">{desc}</p>
      </div>
    </div>
  )
}

function AboutSection() {
  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px]">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">
          {/* Left: image with leaf decorations */}
          <div className="relative flex-1 w-full max-w-[719px]">
            {/* leaf-1 – top-left (Figma: w=91 h=189) */}
            <div className="absolute -top-8 -left-6 w-16 h-32 lg:w-[91px] lg:h-[189px] z-10">
              <Image src="/images/leaf-1.png" alt="" fill className="object-contain" />
            </div>

            <div className="relative w-full h-[380px] md:h-[520px] lg:h-[667px] rounded-2xl overflow-hidden">
              <Image
                src="/images/dish-2.png"
                alt="Our restaurant's signature dish"
                fill
                className="object-cover"
              />
            </div>

            {/* leaf-3 – bottom-right (Figma: w=194 h=129) */}
            <div className="absolute -bottom-6 right-4 w-28 h-20 lg:w-[194px] lg:h-[129px] z-10">
              <Image src="/images/leaf-3.png" alt="" fill className="object-contain" />
            </div>
          </div>

          {/* Right: copy */}
          <div className="flex-1 max-w-[520px]">
            <h2 className="font-david font-bold text-dark text-[40px] md:text-[52px] lg:text-[60px] leading-[65px] mb-8">
              Welcome to Our Restaurant
            </h2>
            <p className="text-muted text-base leading-[29px] mb-10">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
            <Checklist />
            <ActionButtons className="mt-10" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ChefSection() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px]">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 xl:gap-24">
          {/* Left: copy */}
          <div className="flex-1 max-w-[520px]">
            <h2 className="font-david font-bold text-dark text-[40px] md:text-[52px] lg:text-[60px] leading-[65px] mb-8">
              Our Expert Chef
            </h2>
            <p className="text-muted text-base leading-[29px] mb-10">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
            <Checklist />
            <ActionButtons className="mt-10" />
          </div>

          {/* Right: chef image (Figma: 507×695) */}
          <div className="relative flex-1 flex justify-center lg:justify-end">
            {/* leaf-4 decoration */}
            <div className="absolute top-4 right-0 w-14 h-28 lg:w-[96px] lg:h-[178px] z-10 opacity-80">
              <Image src="/images/leaf-4.png" alt="" fill className="object-contain" />
            </div>
            {/* leaf-2 decoration */}
            <div className="absolute -bottom-4 -left-4 w-24 h-16 lg:w-[140px] lg:h-[90px] z-10 opacity-80">
              <Image src="/images/leaf-2.png" alt="" fill className="object-contain" />
            </div>

            <div className="relative w-[280px] sm:w-[380px] lg:w-[507px] aspect-[507/695] rounded-2xl overflow-hidden shadow-card">
              <Image
                src="/images/chef.png"
                alt="Our expert chef"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 bg-surface overflow-hidden">
      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px]">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="font-david font-bold text-dark text-[40px] md:text-[52px] lg:text-[60px] leading-[65px]">
            Our Happy Customers
          </h2>
          <p className="text-muted text-base leading-[29px] max-w-[376px] mx-auto mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt
          </p>
        </div>

        {/* Cards (Figma: w=639 h=446, centered, with avatar overlapping top) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-20">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>

        {/* Dot navigator (Figma: 3 dots, first one wide) */}
        <div className="flex justify-center items-center gap-3 mt-12">
          <div className="w-10 h-[7px] rounded-full bg-dark" />
          <div className="w-[7px] h-[7px] rounded-full bg-[#D9D9D9]" />
          <div className="w-[7px] h-[7px] rounded-full bg-[#D9D9D9]" />
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  name,
  role,
  image,
  quote,
}: {
  name: string
  role: string
  image: string
  quote: string
}) {
  return (
    <div className="relative bg-white shadow-testimonial pt-16 pb-8 px-8 md:px-12">
      {/* Avatar – centered, overlapping card top (Figma: 109×109) */}
      <div className="absolute -top-[54px] left-1/2 -translate-x-1/2 w-[109px] h-[109px] rounded-full overflow-hidden border-4 border-[#D9D9D9]">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>

      {/* Stars (Figma: 5 stars, #FFBB00, Font Awesome) */}
      <div className="flex gap-[12px] mb-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-star text-base leading-none">★</span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-muted text-base leading-[29px] text-center mb-6">{quote}</p>

      {/* Name + role */}
      <p className="font-bold text-dark text-base text-center leading-[29px]">{name}</p>
      <p className="text-muted text-[15px] text-center leading-[29px]">{role}</p>
    </div>
  )
}

function NewsletterSection() {
  return (
    <section className="relative py-20 bg-surface">
      <div className="max-w-[1512px] mx-auto px-5 lg:px-[183px]">
        {/* Rounded image container with overlay (Figma: rounded 40px) */}
        <div className="relative overflow-hidden rounded-[40px]">
          <div className="absolute inset-0">
            <Image
              src="/images/newsletter-bg.png"
              alt=""
              fill
              className="object-cover"
            />
            {/* 30% dark overlay */}
            <div className="absolute inset-0 bg-black/30" />
          </div>

          <div className="relative z-10 py-16 md:py-24 px-6 text-center">
            <h2 className="font-david font-bold text-white text-[32px] md:text-[42px] lg:text-[50px] leading-[58px] mb-10 max-w-[804px] mx-auto">
              Get Our Promo Code by Subscribing To Our Newsletter
            </h2>

            {/* Email input row (Figma: white rounded-[20px] bg, orange subscribe btn) */}
            <div className="max-w-[667px] mx-auto">
              <div className="bg-white rounded-[20px] p-[10px] flex items-center gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 text-dark text-[18px] opacity-50 outline-none bg-transparent placeholder:text-dark min-w-0"
                />
                <button className="shrink-0 bg-primary text-white font-bold text-base px-8 py-4 rounded-[10px] hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-white pt-20 pb-8">
      <div className="max-w-[1512px] mx-auto px-5 lg:px-[180px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] gap-12 lg:gap-16 mb-12">
          {/* Column 1: Logo + description + opening hours */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-5">
              <LogoMark />
              <span className="font-david font-bold text-xl text-dark">Restoran</span>
            </a>
            <p className="text-muted text-base leading-[29px] mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore .{' '}
              <a href="#" className="underline hover:text-primary">
                Learn more
              </a>
            </p>

            <p className="font-bold text-dark text-xs uppercase tracking-wider mb-4">
              Opening Hours
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-1 text-muted text-base leading-[29px]">
              <div>
                <p>Monday – Friday</p>
                <p>8:00 am to 9:00 pm</p>
              </div>
              <div>
                <p>Saturday</p>
                <p>8:00 am to 9:00 pm</p>
              </div>
              <div>
                <p>Sunday</p>
                <p>CLOSED</p>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <p className="font-bold text-dark text-xs uppercase tracking-wider mb-4">
              Navigation
            </p>
            <ul className="space-y-0">
              {['Menu', 'About us', 'Contact us', 'Main dishes'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-muted text-base leading-[40px] hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Dishes */}
          <div>
            <p className="font-bold text-dark text-xs uppercase tracking-wider mb-4">Dishes</p>
            <ul className="space-y-0">
              {['Fish & Viggies', 'Tofu Chili', 'Egg & Cucumber', 'Lumpia w/Sauce'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-muted text-base leading-[40px] hover:text-primary transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <p className="font-bold text-dark text-xs uppercase tracking-wider mb-4">
              Follow Us
            </p>
            <div className="flex gap-4">
              {[
                { Icon: FacebookIcon, label: 'Facebook' },
                { Icon: InstagramIcon, label: 'Instagram' },
                { Icon: TwitterIcon, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-[39px] h-[39px] rounded-full border border-dark flex items-center justify-center text-dark hover:bg-dark hover:text-white transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted text-base leading-[29px]">
            © 2022 Restaurants. All Right Reserved. Designed by{' '}
            <strong className="font-bold text-dark">Isaac</strong>
          </p>
          <p className="text-muted text-base">
            Terms of Service&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Privacy Policy
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <DishesSection />
      <AboutSection />
      <ChefSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
