import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { stats } from "@/lib/home-content";

export function StatsBand() {
  return (
    <section
      aria-label="Lumora Health at a glance"
      className="mt-24 bg-[#0b5d6b] text-white"
    >
      <Reveal>
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-14 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col px-4 text-center">
              <dt className="order-2 mt-2 text-sm font-medium text-white/75">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-4xl font-bold text-white sm:text-5xl">
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
