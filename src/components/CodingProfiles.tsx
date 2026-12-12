import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const profiles = [
  {
    name: "LeetCode",
    icon: "https://cdn.theorg.com/36218b9f-879b-481e-9332-ebc4692d7587_thumb.jpg",
    href: "https://leetcode.com/u/SURYA_B_2006/",
    details: "550+ problems solved | Contest rating 2015",
  },
  {
    name: "HackerRank",
    icon: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    href: "https://www.hackerrank.com/profile/surya_b2024aids",
    details: "Python 3★ | SQL 4★ | C 3★",
  },
  {
    name: "CodeChef",
    icon: "https://cdn.codechef.com/sites/all/themes/abessive/cc-logo.png",
    href: "https://www.codechef.com/users/surya10072006",
    details: "650+ problems solved | Highest rating 1105 (Div 4) | Global rank 110,859",
  },
  {
    name: "SkillRack",
    icon: "https://pbs.twimg.com/profile_images/1046724001039433729/aUapl7nz_400x400.jpg",
    href: "http://www.skillrack.com/profile/514571/b33ebf7b10b6d1de064b9239d700dbee1071e826",
    details: "800+ problems solved | Rank 38,549 | 245 Bronze medals",
  },
];

const ProfileIcon = ({ name, src }: { name: string; src: string }) => {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <span className="flex h-14 min-w-14 items-center justify-center rounded-md border border-border bg-muted px-2 font-mono text-[10px] text-muted-foreground">{name}</span>
  ) : (
    <img
      src={src}
      alt={`${name} icon`}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="h-14 w-14 rounded-md bg-white object-contain p-1"
      onError={() => setFailed(true)}
    />
  );
};

export const CodingProfiles = () => (
  <section id="coding" className="scroll-mt-20 bg-section px-4 py-24 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Practice</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Coding Profiles</h2>
        <p className="mt-3 text-muted-foreground">Problem solving and practice across four platforms.</p>
      </div>
      <div className="card-grid mt-9 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {profiles.map((profile, index) => {
          const wideCard = index === profiles.length - 1;
          return (
          <a
            key={profile.name}
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            data-card
            data-magnetic
            data-accent="amber"
            data-visual="cube"
            className={`tilt-card flex min-h-56 items-start gap-5 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60 ${wideCard ? "flex-col md:flex-row lg:col-span-3 lg:flex-row-reverse lg:items-center lg:gap-8" : ""}`}
          >
            <ProfileIcon name={profile.name} src={profile.icon} />
            <span className="min-w-0 flex-1">
              <span className="flex items-start justify-between gap-3">
                <span className="font-heading text-xl font-semibold">{profile.name}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
              </span>
              <span className="mt-3 block text-sm leading-6 text-muted-foreground">{profile.details}</span>
            </span>
          </a>
          );
        })}
      </div>
    </div>
  </section>
);
