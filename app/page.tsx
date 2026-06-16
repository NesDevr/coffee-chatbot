import ChatWidget from "@/components/ChatWidget";
import { Navbar } from "@/components/navbar";
import { MessageCircle, Quote, Star } from "lucide-react";
import Image from "next/image";

const products = [
  {
    name: "Morning Roast",
    price: "$15.99",
    note: "Bright caramel finish",
    image: "/morningroast.png",
  },
  {
    name: "House Espresso",
    price: "$18.99",
    note: "Dense crema blend",
    image: "/houseespresso.png",
  },
  {
    name: "Midnight Decaf",
    price: "$14.99",
    note: "Smooth cocoa body",
    image: "/midnightdecaf.png",
  },
];

const reviews = [
  {
    name: "John Deo",
    text: "Rich, clean, and never bitter. This is the bag I reach for before the day gets loud.",
  },
  {
    name: "Maya Cruz",
    text: "The espresso roast pulls beautifully at home. Dark enough to feel luxe, still balanced.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050403] text-zinc-100">
      <Navbar />

      <section className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden">
        <Image
          src="/hero2.png"
          alt="Coffee beans in a glass cup"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050403_0%,rgba(5,4,3,.88)_28%,rgba(5,4,3,.38)_58%,rgba(5,4,3,.78)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050403] to-transparent" />
        <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-6xl items-center px-5 py-20">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-[#d8ad72]">
              Small batch roasted
            </p>
            <h1 className="max-w-xl text-5xl font-black uppercase leading-[0.95] text-white sm:text-7xl">
              Fresh coffee in the morning
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-zinc-300">
              Dark-roasted beans, smooth espresso blends, and weekday bags made
              for the first quiet cup before everything starts moving.
            </p>
            <a
              href="#menu"
              className="mt-8 inline-flex h-11 items-center bg-[#d8ad72] px-7 text-sm font-bold text-black transition hover:bg-[#f0c789]"
            >
              Get yours now
            </a>
          </div>
        </div>
      </section>

      <ChatWidget />

      <section id="menu" className="scroll-mt-24 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Our menu"
            title="Coffee worth slowing down for"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.name}
                className="group border border-white/10 bg-[#0c0b0b] p-4 text-center shadow-2xl shadow-black/30"
              >
                <div className="relative h-80 overflow-hidden border border-[#d8ad72]/20 bg-black">
                  <Image
                    src={product.image}
                    alt={`${product.name} coffee bag`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{product.note}</p>
                <div className="mt-4 text-lg font-bold text-[#d8ad72]">
                  {product.price}
                </div>
                <button className="mt-5 h-10 bg-[#d8ad72] px-5 text-sm font-bold text-black transition hover:bg-[#f0c789]">
                  View details
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 border-y border-white/10 bg-black py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-80 overflow-hidden border border-white/10">
            <Image
              src="/Hero.png"
              alt="Roasted coffee beans"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center bg-[#111116] p-8">
            <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#d8ad72]">
              About us
            </p>
            <h2 className="mt-4 text-3xl font-black text-white">
              What makes our coffee special?
            </h2>
            <p className="mt-5 leading-8 text-zinc-300">
              Degas Coffee Beans is built around a simple promise: deep flavor
              without muddy bitterness. We roast for aroma, texture, and a cup
              that still tastes intentional after the first sip.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex h-10 w-fit items-center bg-[#d8ad72] px-6 text-sm font-bold text-black transition hover:bg-[#f0c789]"
            >
              Learn more
            </a>
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-24 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow="Reviews" title="Regulars say it best" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="border border-white/10 bg-[#0c0b0b] p-8"
              >
                <Quote className="text-[#d8ad72]" size={42} />
                <p className="mt-5 leading-8 text-zinc-300">{review.text}</p>
                <div className="mt-6 font-extrabold text-white">
                  {review.name}
                </div>
                <div className="mt-2 flex gap-1 text-[#d8ad72]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 bg-[#d8ad72] px-5 py-16 text-black"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em]">
              Get in touch
            </p>
            <h2 className="mt-3 text-3xl font-black">
              Need a bag for tomorrow morning?
            </h2>
          </div>
          <a
            href="mailto:hello@degascoffee.example"
            className="inline-flex h-12 w-fit items-center bg-black px-7 text-sm font-bold text-white transition hover:bg-zinc-900"
          >
            Contact now
          </a>
        </div>
      </section>
    </main>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#d8ad72]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
