export default function About(){
  return (
    <div className="max-w-[980px] mx-auto px-4 xl:px-6 py-10">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="p-8">
            <p className="text-xs font-bold tracking-[0.2em] text-sky-600">ABOUT ELECTRONICX</p>
            <h1 className="mt-2 text-3xl font-black leading-tight">Technology<br/>made simple.</h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">ElectronicX is a premium electronics marketplace built on a simple promise: genuine products, transparent pricing, and service you can trust. From flagship smartphones to pro-grade cameras, we curate technology that powers your work, creativity and everyday life.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4 border"><p className="font-bold">2018</p><p className="text-xs text-zinc-500">Founded in Mumbai, India</p></div>
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-4 border"><p className="font-bold">500k+ customers</p><p className="text-xs text-zinc-500">Trusted across India</p></div>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=700&fit=crop" alt="ElectronicX showroom - premium technology" className="w-full h-full object-cover min-h-[320px]" loading="lazy"/>
        </div>
        <div className="p-8 grid md:grid-cols-3 gap-6 border-t border-zinc-200 dark:border-zinc-800">
          <div><h3 className="font-bold">Our Mission</h3><p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Make premium technology accessible with honest guidance, fair prices and reliable after-sales support.</p></div>
          <div><h3 className="font-bold">Quality Promise</h3><p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Every product is sourced from authorized distributors, sealed and verified. No refurbished sold as new.</p></div>
          <div><h3 className="font-bold">Customer First</h3><p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Fast delivery, 7-day returns, and dedicated support via phone, chat and email.</p></div>
        </div>
        <div className="px-8 pb-8">
          <h3 className="font-bold">Why customers choose ElectronicX</h3>
          <ul className="mt-3 grid md:grid-cols-2 gap-2 text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5">
            <li>Authentic electronics with manufacturer warranty</li>
            <li>Secure payments — UPI, cards, net banking, COD</li>
            <li>Free delivery on orders over ₹5,000</li>
            <li>Easy 7-day returns & dedicated support 9am–9pm</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

