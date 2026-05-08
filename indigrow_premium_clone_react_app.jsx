export default function IndigrowPremiumClone() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-wide">
            Indigrow <span className="text-yellow-500">Capital</span>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-white/70">
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#opportunities">Opportunities</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className="bg-yellow-500 text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition">
            Book Call
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden pt-40 pb-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-blue-500/10" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 rounded-full mb-8 text-yellow-400 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Curated Alternative Investments
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
              Unlock <span className="text-yellow-500">Smarter</span>
              <br />
              Wealth Creation
            </h1>

            <p className="text-white/60 text-lg leading-8 max-w-xl mb-10">
              Access exclusive high-yield opportunities across invoice discounting,
              asset-backed investments, retail debt, green energy and more.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition">
                Explore Investments
              </button>

              <button className="border border-white/10 bg-white/5 px-8 py-4 rounded-2xl hover:bg-white/10 transition">
                Schedule Consultation
              </button>
            </div>

            <div className="flex flex-wrap gap-10 mt-16">
              <div>
                <div className="text-4xl font-bold text-yellow-500">₹500Cr+</div>
                <div className="text-white/50 mt-2">Capital Facilitated</div>
              </div>

              <div>
                <div className="text-4xl font-bold text-yellow-500">1200+</div>
                <div className="text-white/50 mt-2">Active Investors</div>
              </div>

              <div>
                <div className="text-4xl font-bold text-yellow-500">18%+</div>
                <div className="text-white/50 mt-2">Peak IRR</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-yellow-500/20 rounded-full" />

            <div className="relative border border-white/10 bg-white/5 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="text-white/40 text-sm">Portfolio Performance</div>
                  <div className="text-3xl font-bold mt-2">+15.3%</div>
                </div>

                <div className="bg-green-500/10 text-green-400 px-4 py-2 rounded-xl text-sm">
                  +4.2% this month
                </div>
              </div>

              <div className="space-y-5">
                {[70, 85, 60, 95, 80, 100].map((h, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-24 text-sm text-white/50">
                      Month {i + 1}
                    </div>

                    <div className="flex-1 h-4 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-full"
                        style={{ width: `${h}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-5 mt-10">
                <div className="border border-white/10 bg-black/40 rounded-2xl p-5">
                  <div className="text-white/40 text-sm">Invoice Discounting</div>
                  <div className="text-2xl font-bold mt-3 text-yellow-500">
                    13.2%
                  </div>
                </div>

                <div className="border border-white/10 bg-black/40 rounded-2xl p-5">
                  <div className="text-white/40 text-sm">Green Energy</div>
                  <div className="text-2xl font-bold mt-3 text-green-400">
                    14.8%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-28 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-5">
              Investment Products
            </div>

            <h2 className="text-5xl font-bold mb-6">
              Curated Alternative Investments
            </h2>

            <p className="text-white/50 max-w-2xl mx-auto leading-8">
              Diversified investment opportunities structured for superior
              risk-adjusted returns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                title: 'Invoice Discounting',
                irr: '10–14%',
                desc: 'Short-duration opportunities backed by verified invoices.'
              },
              {
                title: 'Asset Backed Investments',
                irr: '12–18%',
                desc: 'Secured structures with collateral protection.'
              },
              {
                title: 'Green Energy',
                irr: '11–15%',
                desc: 'ESG aligned infrastructure opportunities.'
              },
              {
                title: 'Retail Debt',
                irr: '8–11%',
                desc: 'Curated retail lending opportunities.'
              },
              {
                title: 'Revenue Financing',
                irr: '18%+',
                desc: 'Growth capital for high performing businesses.'
              },
              {
                title: 'Settlement Financing',
                irr: '12–16%',
                desc: 'Short term liquidity-backed opportunities.'
              }
            ].map((item, i) => (
              <div
                key={i}
                className="group border border-white/10 bg-white/[0.03] rounded-3xl p-8 hover:border-yellow-500/30 hover:bg-yellow-500/[0.03] transition duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-3xl mb-8">
                  📈
                </div>

                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <div className="text-yellow-500 font-bold text-xl">
                    {item.irr}
                  </div>
                </div>

                <p className="text-white/50 leading-7 mb-8">
                  {item.desc}
                </p>

                <button className="w-full py-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500 hover:text-black transition font-semibold">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-5">
              Why Indigrow
            </div>

            <h2 className="text-5xl font-bold mb-8 leading-tight">
              Built For Modern Wealth Creation
            </h2>

            <p className="text-white/50 leading-8 text-lg mb-12">
              We combine institutional quality due diligence, curated deal flow,
              and personalized advisory to help investors access opportunities
              beyond traditional markets.
            </p>

            <div className="space-y-6">
              {[
                'Exclusive Deal Access',
                'Rigorous Due Diligence',
                'Diversified Opportunities',
                'Dedicated Advisory Support',
                'Transparent Reporting'
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border border-white/10 bg-white/[0.03] rounded-2xl p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-yellow-500 text-black flex items-center justify-center font-bold">
                    ✓
                  </div>

                  <div className="text-lg">{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              ['₹500Cr+', 'Capital Facilitated'],
              ['99.2%', 'Repayment Rate'],
              ['1200+', 'Investors'],
              ['18%+', 'Peak IRR']
            ].map(([value, label], i) => (
              <div
                key={i}
                className="border border-white/10 bg-white/[0.03] rounded-3xl p-10 text-center"
              >
                <div className="text-4xl font-bold text-yellow-500 mb-4">
                  {value}
                </div>

                <div className="text-white/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="opportunities"
        className="py-28 px-6 bg-zinc-950"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <div className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-5">
                Live Opportunities
              </div>

              <h2 className="text-5xl font-bold">
                Current Investment Deals
              </h2>
            </div>

            <button className="bg-yellow-500 text-black px-6 py-4 rounded-2xl font-bold">
              View All Opportunities
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10">
            <div className="grid grid-cols-6 bg-yellow-500/10 p-6 text-sm uppercase tracking-wider text-white/60 font-semibold">
              <div>Opportunity</div>
              <div>Category</div>
              <div>Tenure</div>
              <div>IRR</div>
              <div>Minimum</div>
              <div>Status</div>
            </div>

            {[
              ['Infra Invoice Pool', 'Invoice', '45 Days', '13.2%', '₹5L', 'Open'],
              ['Solar SPV Rajasthan', 'Green Energy', '24 Months', '14.8%', '₹25L', 'Open'],
              ['MSME Revenue Pool', 'Revenue Financing', '12 Months', '19.5%', '₹10L', 'Filling Fast']
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-6 p-6 border-t border-white/5 hover:bg-white/[0.03] transition"
              >
                {row.map((col, j) => (
                  <div
                    key={j}
                    className={j === 3 ? 'text-yellow-500 font-bold' : 'text-white/70'}
                  >
                    {col}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-5">
            Testimonials
          </div>

          <h2 className="text-5xl font-bold mb-16">
            Trusted By Investors Across India
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Indigrow helped me diversify beyond traditional investments.',
              'Excellent due diligence and transparent communication.',
              'The green energy opportunities have been exceptional.'
            ].map((text, i) => (
              <div
                key={i}
                className="border border-white/10 bg-white/[0.03] rounded-3xl p-8"
              >
                <div className="text-yellow-500 text-5xl mb-6">“</div>

                <p className="text-white/60 leading-8 mb-8">
                  {text}
                </p>

                <div>
                  <div className="font-bold">Investor {i + 1}</div>
                  <div className="text-white/40 text-sm mt-1">
                    HNI Investor
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="py-28 px-6 bg-gradient-to-b from-zinc-950 to-black"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-5">
              Get Started
            </div>

            <h2 className="text-5xl font-bold leading-tight mb-8">
              Start Building Smarter Wealth Today
            </h2>

            <p className="text-white/50 text-lg leading-8 mb-12">
              Speak with an advisor and explore curated opportunities aligned
              with your financial goals.
            </p>

            <div className="space-y-5">
              {[
                'Complimentary Portfolio Review',
                'Personalized Advisory',
                'Curated Deal Access',
                'Dedicated Relationship Manager'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-yellow-500 text-black flex items-center justify-center font-bold">
                    ✓
                  </div>

                  <div>{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.03] backdrop-blur-2xl rounded-3xl p-10">
            <h3 className="text-3xl font-bold mb-10">
              Schedule Consultation
            </h3>

            <div className="space-y-6">
              <input
                placeholder="Full Name"
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-500"
              />

              <input
                placeholder="Email Address"
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-500"
              />

              <input
                placeholder="Phone Number"
                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-500"
              />

              <select className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-yellow-500 text-white/70">
                <option>Select Investment Interest</option>
                <option>Invoice Discounting</option>
                <option>Green Energy</option>
                <option>Asset Backed Investments</option>
              </select>

              <button className="w-full bg-yellow-500 text-black py-5 rounded-2xl font-bold hover:scale-[1.01] transition">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 px-6 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-2xl font-bold">
              Indigrow <span className="text-yellow-500">Capital</span>
            </div>

            <div className="text-white/40 mt-2 text-sm">
              Premium Alternative Investments Platform
            </div>
          </div>

          <div className="text-white/30 text-sm text-center md:text-right max-w-xl leading-7">
            Investments in alternative assets are subject to risk. Past
            performance does not guarantee future returns.
          </div>
        </div>
      </footer>
    </div>
  )
}
