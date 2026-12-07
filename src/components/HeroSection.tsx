import Link from "next/link";
import { asset } from "@/data/images";
import { RfqTrigger } from "@/components/RfqProvider";
export default function HeroSection() {
  const image = asset("/images/hero.png", 1280);
  return <section className="hero-panel relative overflow-hidden">
    <div className="studio-container grid lg:grid-cols-12 items-center gap-10 lg:gap-4 py-12 lg:py-16">
      <div className="lg:col-span-7 lg:pr-8 relative z-10">
        <p className="overline inline-flex rounded-full px-4 py-3 bg-glintic-sage-light text-glintic-sage-dark mb-6">B2B STUDIO SUPPLY SOLUTIONS</p>
        <p className="hero-poetic">Crafted for Sacred Movement.</p>
        <h1 className="hero-title"><span>Studio-grade yoga and Pilates essentials,</span>{" "}<span>made for your brand.</span></h1>
        <p className="lead text-glintic-slate mt-6 max-w-[38rem]">Private label, flexible MOQ and destination-based DDP quotation for studios, retailers and wellness brands.</p>
        <p className="hero-note mt-4 max-w-[34rem]">MOQ, sampling lead time and freight are confirmed per product, customization brief and destination.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <RfqTrigger type="Sample Box" className="btn btn-primary w-full sm:w-auto">Order Studio Sample Box</RfqTrigger>
          <Link href="/#collections" className="btn btn-secondary hero-secondary w-full sm:w-auto">Explore 5 Collections <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <figure className="lg:col-span-5 relative"><div className="overflow-hidden rounded-t-[100px] rounded-b-xl lg:rounded-tl-[160px] lg:rounded-tr-xl aspect-[4/3] lg:aspect-[5/6]"><img src={image.src} srcSet={image.srcSet} sizes="(min-width:1280px) 560px, (min-width:1024px) 42vw, 100vw" width={image.width} height={image.height} alt="A quiet yoga practice in warm natural light" loading="eager" fetchPriority="high" decoding="async" className="w-full h-full object-cover object-[72%_center]" /></div><figcaption className="absolute bottom-5 left-5 right-5 bg-glintic-cream/95 backdrop-blur-md rounded-lg p-5 flex items-center justify-between gap-4"><span className="font-serif text-2xl lg:text-3xl">A practice. A place. A feeling.</span><span className="overline text-glintic-sage-dark hidden sm:block">The Studio Edit</span></figcaption></figure>
    </div>
    <div className="border-t border-glintic-line-dark"><div className="studio-container flex flex-wrap justify-between gap-4 py-5 text-xs text-glintic-slate"><span>For independent studios, wellness spaces &amp; brands</span><span>Yoga · Pilates · Restorative · Fascia Recovery · Studio Retail</span></div></div>
  </section>;
}
