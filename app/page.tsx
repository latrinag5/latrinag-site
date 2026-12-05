import Image from "next/image";
import { Phone, Mail, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative flex-1 flex flex-col justify-center px-6 md:px-16 py-24 overflow-hidden border-b border-[var(--line)]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(193,127,71,0.14), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 100%, rgba(184,147,85,0.10), transparent 60%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto text-center animate-fade-up">
          <div className="mx-auto mb-6 h-72 w-[215px] md:h-96 md:w-[287px] relative">
            <Image
              src="https://g.tlcdn.com/gen/dda1ef62275440cb969682d4869fa1b1.png"
              alt="LaTrina Gerstberger"
              fill
              sizes="287px"
              className="object-contain object-bottom"
              style={{
                maskImage:
                  "radial-gradient(ellipse 65% 80% at 50% 65%, black 55%, transparent 95%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 65% 80% at 50% 65%, black 55%, transparent 95%)",
              }}
              priority
            />
          </div>

          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="h-px w-10 bg-[var(--copper)]" />
            <span className="text-xs tracking-[0.35em] uppercase text-[var(--copper-light)]">
              Build it. Fund it. Protect it. Pass it on.
            </span>
            <span className="h-px w-10 bg-[var(--copper)]" />
          </div>

          <h1 className="font-display text-5xl md:text-6xl leading-[1.1] mb-6 text-[var(--ivory)]">
            4 Questions. Your Real Numbers.<br />
            <em className="italic text-[var(--copper-light)]">A Plan Designed to Last.</em>
          </h1>

          <p className="text-[var(--ivory-dim)] text-lg font-light max-w-xl mx-auto">
            LaTrina Gerstberger &mdash; Licensed Life Insurance Agent
          </p>
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-16 py-24 border-b border-[var(--line)]">
        <div className="max-w-3xl mx-auto space-y-6 text-[var(--ivory-dim)] leading-relaxed text-[15px] md:text-base">
          <p className="font-display text-2xl md:text-3xl leading-snug text-[var(--ivory)]">
            Retirement isn&rsquo;t about chasing short-term returns. It&rsquo;s about
            finding the money you&rsquo;re losing without realizing it and putting it
            to work for the long game.
          </p>
          <p>
            My family builds and renovates homes. A house that was solid 20 years ago
            still needs regular inspections to last the next 50, because wiring ages, 
            roofs suffer hail damage and pipes crack. Retirement plans are no different.
          </p>
          <p>
            Whether you&rsquo;re starting from bare ground or already have a plan and a
            team in place, I help business owners answer questions like these:
          </p>
          <ul className="space-y-3 pl-1">
            <li>🏗️ Is my retirement plan built to last, or will it fall short?</li>
            <li>🔍 Where am I losing money without realizing it?</li>
            <li>💼 Is my capital working in more than one place?</li>
            <li>🛡️ If something happened to me, would my family and business be protected?</li>
            <li>🔑 What will I pass on, and how much of it will actually reach the next generation?</li>
          </ul>
          <p>
            My favorite place to start is the four questions that matter most to your
            retirement. Most people have never seen these answered with their own
            numbers.
          </p>
          <p>
            <strong className="font-medium text-[var(--ivory)]">
              My passion is helping business owners keep their capital working where it
              earns the most, while still building the retirement and legacy they&rsquo;ve
              worked so hard for.
            </strong>{" "}
            Strong structures are built by strong teams. I work alonside an experienced team   
            of specialists, and we collaborate with the CPA, attorney and advisors you 
            already trust. You keep the team you have. We add innovation and strength to it.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 py-24 border-b border-[var(--line)] bg-[var(--navy)]/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-4 text-[var(--ivory)]">
            Do you know your four numbers?
          </h2>
          <p className="text-[var(--ivory-dim)] mb-10">
            A free 30-minute Financial GPS Session. See where your current plan is
            headed, with your numbers. No pressure, just clarity.
          </p>
          <a
            href="https://latrinag.com/gps"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-[var(--copper)] text-[var(--navy-deep)] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[var(--copper-light)] transition-colors"
          >
            Book Your Financial GPS Session
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-16 py-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs text-[var(--ivory-dim)]/70 leading-relaxed">
  LaTrina Gerstberger is a licensed insurance producer in TX, KS, CO, NM,
  LA, AZ, TN, FL, NC, SC, OH, NJ, MD, UT, WA, and CA, with additional
  non-resident licensing available as needed. She does not provide legal or
  tax advice. All strategies referenced are designed and implemented in
  partnership with a network of specialists and should be reviewed
  independently by each client’s own CPA, attorney, and financial advisor.
  Insurance products are subject to carrier underwriting and claims-paying
  ability, and illustrated results are non-guaranteed.
</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--ivory-dim)]/50">
            <span className="flex items-center gap-2">
              <Phone className="h-3 w-3" />
              <a href="tel:8065726977" className="hover:text-[var(--copper-light)] transition-colors">
                (806) 572-6977
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-3 w-3" />
              <a href="mailto:trina@latrinag.com" className="hover:text-[var(--copper-light)] transition-colors">
                trina@latrinag.com
              </a>
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
