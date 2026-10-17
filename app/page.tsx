import Image from "next/image";
import { Phone, ArrowRight } from "lucide-react";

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
              LJG Financial
            </span>
            <span className="h-px w-10 bg-[var(--copper)]" />
          </div>

          <h1 className="font-display text-5xl md:text-6xl leading-[1.1] mb-6 text-[var(--ivory)]">
            Personal Access.<br />
            <em className="italic text-[var(--copper-light)]">Strategic Solutions.</em>
          </h1>

          <p className="text-[var(--ivory-dim)] text-lg font-light max-w-xl mx-auto">
  LaTrina Gerstberger — Licensed Insurance Producer
</p>
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-16 py-24 border-b border-[var(--line)]">
        <div className="max-w-3xl mx-auto space-y-6 text-[var(--ivory-dim)] leading-relaxed text-[15px] md:text-base">
          <p>
  I’m LaTrina, and I love helping business owners and families get clear on
  the big questions that keep them up at night. What happens to the business 
  when I step back? How do I plan for taxes and protect the legacy I've worked
  so hard to build? How can my capital work in more than one place at a time?
</p>
<p>
  I’m a licensed insurance producer with a passion for serving, and I work
  within a collaborative network of specialists in advanced planning, case
  design, and retirement optimization. For business owners, I understand 
  growth comes first. Your capital is already working hard, and planning for 
  retirement can get pushed to the side. But what if you didn't have to 
  choose between growing your business and planning for your future? I help
  owners explore whether there's a tax-advantaged way to do both.
</p>
<p>
  <strong className="font-medium text-[var(--ivory)]">
    My role is to be your guide from the first conversation forward.
  </strong>{" "}
  I take the time to understand your goals and your business, gather the
  right information, and make the right introductions. Then I stay with you
  through annual reviews. The specialists handle the technical design and
  stress-testing, and we make sure everything is explained in detail
  so you always know where you stand.
</p>
<p>
  My passion for uncovering tax-preferred and capital-efficient options
  grows every day through training and mentorship from my network of 
  experienced specialists. I bring curiosity, energy, and a results-first 
  mindset to every conversation. My focus is on stress-tested, conservative, 
  well-structured strategies built on realistic assumptions and clearly 
  defined outcomes and I am honored to walk alongside each family I serve.
</p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 py-24 border-b border-[var(--line)] bg-[var(--navy)]/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-4 text-[var(--ivory)]">
            Ready to see if retirement optimization strategies fit your planning needs?
          </h2>
          <p className="text-[var(--ivory-dim)] mb-10">
            Book a private introductory call, a friendly, no-pressure conversation
  about your goals.
          </p>
          <a
            href="https://calendly.com/latrina-ljg/new-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-[var(--copper)] text-[var(--navy-deep)] px-8 py-4 text-sm tracking-wide font-medium hover:bg-[var(--copper-light)] transition-colors"
          >
            Book Your Introductory Call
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
          <div className="flex items-center justify-center gap-2 text-xs text-[var(--ivory-dim)]/50">
            <Phone className="h-3 w-3" />
            <a href="tel:8065726977" className="hover:text-[var(--copper-light)] transition-colors">
              (806) 572-6977
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
