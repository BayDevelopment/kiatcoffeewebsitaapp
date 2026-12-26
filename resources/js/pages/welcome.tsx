import { Head, Link, usePage } from "@inertiajs/react";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  X,
  Sparkles,
  Star,
} from "lucide-react";

import { dashboard, login, register } from "@/routes";

const menuItems = [
  {
    name: "Signature Coffee",
    description: "Pilihan kopi spesial dengan cita rasa khas.",
    price: "Mulai dari Rp18.000",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
    tag: "BEST SELLER",
  },
  {
    name: "Creamy Latte",
    description: "Perpaduan espresso dan susu yang lembut.",
    price: "Mulai dari Rp22.000",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
    tag: "FAVORITE",
  },
  {
    name: "Fresh Coffee",
    description: "Nikmati kesegaran kopi untuk menemani harimu.",
    price: "Mulai dari Rp20.000",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=85",
    tag: "POPULAR",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=85",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85",
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=85",
];

export default function Welcome() {
  const { auth } = usePage().props as any;
  const [mobileMenu, setMobileMenu] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Our Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <Head title="Kiat Coffee - Tempat Nongkrong Santai di Kota Cilegon">
        <meta
          name="description"
          content="Kiat Coffee, tempat nongkrong santai dan menikmati kopi dengan suasana nyaman di Kota Cilegon."
        />
      </Head>

      <div className="min-h-screen overflow-hidden bg-[#fffefa] font-sans text-[#171717]">
        {/* NAVBAR */}
        <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#fffefa]/90 backdrop-blur-xl">
          <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#171717] text-[#f6c844]">
                <Coffee size={24} strokeWidth={2.5} />
              </div>

              <div>
                <h1 className="text-xl font-extrabold tracking-tight">
                  Kiat<span className="text-[#e8ae19]">.</span>
                </h1>
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gray-500">
                  Coffee & Space
                </p>
              </div>
            </a>

            <div className="hidden items-center gap-9 md:flex">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[13px] font-semibold text-gray-600 transition hover:text-[#d5a313]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              {auth.user ? (
                <Link
                  href={dashboard()}
                  className="rounded-full bg-[#171717] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#d5a313] hover:text-black"
                >
                  Dashboard <ArrowUpRight className="ml-1 inline" size={15} />
                </Link>
              ) : (
                <Link
                  href={login()}
                  className="rounded-full bg-[#171717] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#d5a313] hover:text-black"
                >
                  Get Started <ArrowUpRight className="ml-1 inline" size={15} />
                </Link>
              )}
            </div>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f1e7] md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          {mobileMenu && (
            <div className="border-t border-black/5 bg-[#fffefa] px-6 py-5 shadow-xl md:hidden">
              <div className="flex flex-col gap-5">
                {navLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenu(false)}
                    className="text-sm font-semibold text-gray-700"
                  >
                    {item.label}
                  </a>
                ))}

                {auth.user ? (
                  <Link
                    href={dashboard()}
                    className="rounded-full bg-[#171717] px-5 py-3 text-center text-sm font-bold text-white"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    href={login()}
                    className="rounded-full bg-[#171717] px-5 py-3 text-center text-sm font-bold text-white"
                  >
                    Get Started
                  </Link>
                )}
              </div>
            </div>
          )}
        </header>

        <main>
          {/* HERO SECTION */}
          <section
            id="home"
            className="relative flex min-h-[760px] items-center overflow-hidden pt-28 lg:min-h-[820px]"
          >
            {/* Decorative blobs */}
            <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#f6c844]/20 blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 top-40 h-[500px] w-[500px] rounded-full bg-[#171717]/5 blur-[110px]" />
            <div className="pointer-events-none absolute bottom-0 right-1/3 h-60 w-60 rounded-full bg-[#f6c844]/20 blur-[90px]" />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
              <div className="relative z-10">
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#e9d9a6] bg-[#fff9e9] px-4 py-2">
                  <Sparkles size={15} className="text-[#d5a313]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b6a13]">
                    Your Favorite Coffee Spot in Cilegon
                  </span>
                </div>

                <h2 className="max-w-2xl text-[46px] leading-[1.12] font-extrabold tracking-[-2px] sm:text-6xl lg:text-[72px]">
                  More Than
                  <br />
                  Just A{" "}
                  <span className="relative inline-block text-[#e5b52e]">
                    Coffee.
                    <svg
                      className="absolute -bottom-3 left-0 w-full"
                      viewBox="0 0 250 15"
                      fill="none"
                    >
                      <path
                        d="M3 10C60 1 180 1 247 9"
                        stroke="#e5b52e"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h2>

                <p className="mt-9 max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
                  Temukan tempat terbaik untuk menikmati secangkir kopi, berbagi
                  cerita, dan menghabiskan waktu bersama orang-orang tersayang.
                  Selamat datang di Kiat Coffee.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#menu"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-4 text-xs font-bold text-white shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:bg-[#e8b62c] hover:text-black"
                  >
                    Explore Our Menu
                    <ArrowUpRight size={17} />
                  </a>

                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 px-4 py-4 text-xs font-bold text-gray-700 transition hover:text-[#d5a313]"
                  >
                    Discover More
                    <ArrowDown size={15} />
                  </a>
                </div>

                <div className="mt-14 flex flex-wrap items-center gap-8 border-t border-black/10 pt-7">
                  <div>
                    <p className="text-2xl font-extrabold">100%</p>
                    <p className="mt-1 text-[10px] font-medium text-gray-400">
                      Good Vibes
                    </p>
                  </div>
                  <div className="h-10 w-px bg-gray-200" />
                  <div>
                    <p className="text-2xl font-extrabold">Fresh</p>
                    <p className="mt-1 text-[10px] font-medium text-gray-400">
                      Every Cup
                    </p>
                  </div>
                  <div className="h-10 w-px bg-gray-200" />
                  <div>
                    <p className="text-2xl font-extrabold">Cilegon</p>
                    <p className="mt-1 text-[10px] font-medium text-gray-400">
                      Our Location
                    </p>
                  </div>
                </div>
              </div>

              {/* HERO IMAGE */}
              <div className="relative mx-auto w-full max-w-[520px]">
                <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#f6c844] opacity-70 blur-3xl" />

                <div className="relative aspect-[4/4.4] overflow-hidden rounded-[42%_42%_28px_28px] border-[8px] border-white shadow-2xl shadow-black/10">
                  <img
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=90"
                    alt="Suasana coffee shop Kiat Coffee"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <div className="absolute bottom-8 left-8 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f6c844]">
                      Enjoy Every Moment
                    </p>
                    <h3 className="mt-2 text-3xl font-extrabold">
                      Coffee & Chill.
                    </h3>
                  </div>
                </div>

                {/* Floating card */}
                <div className="absolute -left-7 top-20 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:flex">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff3c7] text-[#c58c00]">
                    <Coffee size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold">Made With Love</p>
                    <p className="mt-1 text-[10px] text-gray-400">
                      Every single cup
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-3 flex items-center gap-3 rounded-2xl bg-[#171717] p-4 text-white shadow-xl sm:-right-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f6c844] text-black">
                    <Star size={20} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Good Coffee</p>
                    <p className="mt-1 text-[10px] text-gray-400">
                      Better Memories
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* MARQUEE */}
          <section className="overflow-hidden bg-[#171717] py-5">
            <div className="flex items-center justify-around gap-8 whitespace-nowrap text-[#f6c844]">
              {["GOOD COFFEE", "GOOD PEOPLE", "GOOD VIBES", "GOOD MOMENTS"].map(
                (item, index) => (
                  <div key={index} className="flex items-center gap-8">
                    <span className="text-xs font-extrabold tracking-[0.25em]">
                      {item}
                    </span>
                    <span className="text-xl">✳</span>
                  </div>
                ),
              )}
            </div>
          </section>

          {/* ABOUT */}
          <section
            id="about"
            className="relative overflow-hidden py-24 lg:py-32"
          >
            <div className="pointer-events-none absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#f6c844]/20 blur-[100px]" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
              <div className="relative grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85"
                  alt="Coffee preparation"
                  className="mt-12 h-64 w-full rounded-[24px] object-cover sm:h-80"
                />
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=85"
                  alt="Coffee shop interior"
                  className="h-64 w-full rounded-[24px] object-cover sm:h-80"
                />

                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-[#f6c844] px-6 py-4 text-center shadow-xl">
                  <p className="text-sm font-extrabold">Kiat Coffee</p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-widest">
                    A Place To Connect
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#d5a313]">
                  About Kiat Coffee
                </p>

                <h2 className="mt-5 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
                  A Little Coffee,
                  <br />
                  <span className="text-[#d5a313]">A Lot Of Stories.</span>
                </h2>

                <p className="mt-7 text-sm leading-8 text-gray-500">
                  Kiat Coffee hadir sebagai tempat untuk menikmati waktu dengan
                  lebih santai. Kami percaya bahwa secangkir kopi bukan hanya
                  tentang rasa, tetapi juga tentang cerita, kebersamaan, dan
                  momen sederhana yang berkesan.
                </p>

                <p className="mt-4 text-sm leading-8 text-gray-500">
                  Jadikan Kiat Coffee sebagai tempat untuk bertemu teman,
                  menyelesaikan pekerjaan, atau sekadar menikmati waktu luang di
                  Kota Cilegon.
                </p>

                <a
                  href="#contact"
                  className="mt-9 inline-flex items-center gap-3 border-b-2 border-[#e8b62c] pb-2 text-sm font-bold transition hover:gap-5"
                >
                  Get To Know Us
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </section>

          {/* MENU */}
          <section id="menu" className="relative bg-[#f7f5ee] py-24 lg:py-28">
            <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#f6c844]/25 blur-[100px]" />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#d5a313]">
                    Taste The Difference
                  </p>
                  <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Our Special <span className="text-[#d5a313]">Menu.</span>
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500">
                    Temukan pilihan minuman untuk menemani setiap momen
                    terbaikmu di Kiat Coffee.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                  <Coffee size={17} className="text-[#d5a313]" />
                  Made For Coffee Lovers
                </div>
              </div>

              <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {menuItems.map((item) => (
                  <div
                    key={item.name}
                    className="group overflow-hidden rounded-[26px] border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                      <span className="absolute left-5 top-5 rounded-full bg-[#f6c844] px-4 py-2 text-[9px] font-extrabold tracking-wider text-black">
                        {item.tag}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-extrabold">{item.name}</h3>
                        <Coffee size={20} className="shrink-0 text-[#d5a313]" />
                      </div>

                      <p className="mt-3 text-xs leading-7 text-gray-500">
                        {item.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                        <span className="text-xs font-bold text-[#b18412]">
                          {item.price}
                        </span>
                        <a
                          href="#contact"
                          aria-label={`Ask about ${item.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-white transition hover:bg-[#f6c844] hover:text-black"
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-center text-[10px] text-gray-400">
                *Menu dan harga di atas merupakan contoh tampilan. Sesuaikan
                dengan menu aktual Kiat Coffee.
              </p>
            </div>
          </section>

          {/* GALLERY */}
          <section id="gallery" className="py-24 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#d5a313]">
                  Our Atmosphere
                </p>
                <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Moments At <span className="text-[#d5a313]">Kiat.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-500">
                  Setiap sudut punya cerita. Nikmati suasana santai bersama
                  orang-orang terdekat.
                </p>
              </div>

              <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {galleryImages.map((image, index) => (
                  <div
                    key={index}
                    className={`group relative overflow-hidden rounded-[25px] ${index === 1 ? "lg:translate-y-8" : ""}`}
                  >
                    <img
                      src={image}
                      alt={`Coffee shop gallery ${index + 1}`}
                      loading="lazy"
                      className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[360px]"
                    />
                    <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/30" />
                    <div className="absolute bottom-5 left-5 text-white">
                      <p className="text-xs font-bold uppercase tracking-widest">
                        Kiat Coffee
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT CTA */}
          <section
            id="contact"
            className="relative overflow-hidden bg-[#171717] py-24 text-white lg:py-32"
          >
            <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-[#f6c844]/20 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#f6c844]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f6c844] text-black">
                <Coffee size={30} />
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[0.35em] text-[#f6c844]">
                Your Next Favorite Place
              </p>

              <h2 className="mt-5 text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">
                Good Coffee.
                <br />
                <span className="text-[#f6c844]">Great Company.</span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-400">
                Sudah waktunya menikmati secangkir kopi dan menciptakan cerita
                baru. Kami tunggu kedatanganmu di Kiat Coffee!
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Kiat+Coffee+Cilegon"
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f6c844] px-8 py-4 text-xs font-extrabold text-black transition hover:-translate-y-1 hover:bg-white"
              >
                Find Our Location
                <ArrowUpRight size={17} />
              </a>

              <div className="mt-14 flex flex-wrap items-center justify-center gap-7 text-xs text-gray-400">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#f6c844]" />
                  Cilegon, Banten
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={15} className="text-[#f6c844]" />
                  Come & Enjoy
                </span>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="bg-[#111111] px-5 py-9 text-white sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f6c844] text-black">
                <Coffee size={21} />
              </div>
              <div>
                <p className="text-lg font-extrabold">
                  Kiat<span className="text-[#f6c844]">.</span>
                </p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-gray-500">
                  Coffee & Space
                </p>
              </div>
            </a>

            <p className="text-center text-[10px] text-gray-500">
              © {new Date().getFullYear()} Kiat Coffee. All rights reserved.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#home"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-[#f6c844] hover:text-[#f6c844]"
              >
                <Instagram size={17} />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6c844] text-black transition hover:bg-white"
              >
                <ArrowDown className="rotate-180" size={17} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
