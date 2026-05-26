export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded px-3 py-1 text-xs text-[#58a6ff] mb-6 uppercase tracking-widest">
          Maker Marketplace
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Build Retro Consoles<br />
          <span className="text-[#58a6ff]">From Scratch</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Buy and sell PCBs, custom cases, and complete kits for homebrew retro gaming consoles.
          Designed by makers, for makers.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded transition-colors text-sm uppercase tracking-wide"
        >
          Get Access — $19/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", label: "PCBs & Schematics", desc: "Verified designs ready to fab" },
          { icon: "🎮", label: "Complete Kits", desc: "Everything to build your console" },
          { icon: "📦", label: "Digital Delivery", desc: "Instant files + physical shipping" }
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white text-sm font-semibold mb-1">{f.label}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] text-xs uppercase tracking-widest mb-2">Maker Pass</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited product listings",
              "Sell PCBs, cases & full kits",
              "Digital file delivery",
              "Integrated Lemon Squeezy payments",
              "Maker community access",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded transition-colors text-sm uppercase tracking-wide"
          >
            Start Selling Today
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What can I sell on RetroKit Market?",
              a: "PCBs, gerber files, 3D-printable cases, firmware, full console kits, and any hardware or digital goods related to homebrew retro gaming consoles."
            },
            {
              q: "How does digital delivery work?",
              a: "After a buyer completes payment via Lemon Squeezy, they receive an instant download link for digital files. Physical goods use standard shipping with tracking."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel anytime from your account dashboard. Your listings stay active until the end of your billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold mb-2 text-sm">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} RetroKit Market. Built for makers.
      </footer>
    </main>
  );
}
