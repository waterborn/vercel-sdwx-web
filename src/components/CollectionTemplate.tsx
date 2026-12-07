import type { ReactNode } from "react";
import type { Collection } from "@/data/products";
import { RfqTrigger } from "@/components/RfqProvider";
import OpenInquiryList from "@/components/OpenInquiryList";
import { inquiryListCopy } from "@/data/inquiry-list-copy";

/* 五个 Collection 共用的集合页模板：
   Hero → Positioning → Suitable Studios → Product Grid → Catalog Notice → Inquiry List → Quote */
export default function CollectionTemplate({ collection, index, toolbar, children }: {
  collection: Collection;
  index: number;
  toolbar: ReactNode;
  children: ReactNode;
}) {
  return <div>
    <header className="pt-9 pb-10 border-b border-glintic-line-dark">
      <p className="overline text-glintic-sage-dark mb-4">Collection 0{index + 1} · {collection.families}</p>
      <h2 className="display-title">{collection.name}</h2>
      <p className="lead text-glintic-slate mt-5 max-w-2xl">{collection.description}</p>
      <div className="flex flex-wrap gap-3 mt-7">
        <a href="#collection-products" className="btn btn-primary">Explore this collection <span aria-hidden="true">↘</span></a>
        <RfqTrigger className="btn btn-secondary">Request a Quote</RfqTrigger>
      </div>
    </header>
    <div className="grid lg:grid-cols-12 gap-6 py-10 border-b border-glintic-line">
      <div className="lg:col-span-4"><p className="overline text-glintic-sage-dark mb-3">Collection positioning</p><h3 className="section-title">{collection.tagline}</h3></div>
      <div className="lg:col-span-8"><p className="text-glintic-slate">{collection.positioningNote}</p><p className="overline text-glintic-sage-dark mt-7 mb-3">Suitable studios &amp; use cases</p><ul className="flex flex-wrap gap-2">{collection.useCases.map((useCase) => <li key={useCase} className="rounded-full border border-glintic-sage px-4 py-2 text-xs text-glintic-slate">{useCase}</li>)}</ul></div>
    </div>
    <section id="collection-products" className="pt-9">
      {toolbar}
      {children}
    </section>
    <aside className="mt-12 rounded-xl border border-glintic-line bg-glintic-linen p-6 sm:p-8">
      <p className="overline text-glintic-sage-dark mb-3">Catalog reference</p>
      <p className="text-sm text-glintic-slate">{collection.statusNote}</p>
    </aside>
    <section className="mt-10 grid lg:grid-cols-12 gap-6 items-center rounded-xl border border-glintic-line bg-glintic-surface p-6 sm:p-8">
      <div className="lg:col-span-7"><p className="overline text-glintic-sage-dark mb-3">{inquiryListCopy.buildTitle}</p><h3 className="card-title">Bring the names you want to compare.</h3><p className="text-sm text-glintic-muted mt-3">Use “{inquiryListCopy.add}” on any product above. Your selections stay together while you browse this collection.</p></div>
      <div className="lg:col-span-5 flex lg:justify-end"><OpenInquiryList className="btn btn-primary w-full sm:w-auto" /></div>
    </section>
    <section className="mt-10 rounded-xl bg-glintic-sage-light p-7 sm:p-10 text-center">
      <p className="overline text-glintic-sage-dark mb-3">Next step</p>
      <h3 className="section-title">Request a quote for {collection.name}.</h3>
      <p className="text-glintic-slate max-w-2xl mx-auto mt-4 mb-7">Share quantities, materials and destination. Our team confirms specifications, MOQ, lead time and freight in a written quotation.</p>
      <RfqTrigger className="btn btn-primary">Request a Quote <span aria-hidden="true">↗</span></RfqTrigger>
    </section>
  </div>;
}
