import {
  ArrowUpRight,
  BookOpen,
  Coffee,
  GraduationCap,
  MapPin,
  Music2,
  Search,
  Sparkles,
  Utensils,
  Video,
} from "lucide-react";
import { BrowserFrame } from "./browser-frame";

export const ClutchVignette = () => (
  <div className="overflow-hidden rounded-xl border border-[#46362d] bg-[#171411] text-[#f7f0e4] shadow-[0_20px_60px_-25px_rgba(60,40,25,0.35)]">
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-[10px] tracking-wide text-white/60">
      <span>CLUTCH COFFEE CLUB</span>
      <span>COFFEE · CARS · COMMUNITY</span>
    </div>
    <div className="grid min-h-[280px] sm:min-h-[320px] sm:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col justify-between p-6 sm:p-9">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#c9a783]">Single origin · Kenya</p>
          <h2 className="mt-3 font-serif text-4xl leading-[0.95] sm:text-5xl">Coffee for<br />the drive.</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">Bright fruit, rich sweetness, and a smooth finish.</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#e4c6a1]">
          <span className="grid size-9 place-items-center rounded-full border border-[#e4c6a1]/40"><Coffee className="size-4" /></span>
          91 Octane · Medium roast
        </div>
      </div>
      <div className="relative flex min-h-48 items-center justify-center overflow-hidden bg-[#c5a783] sm:min-h-0">
        <div className="absolute -right-12 -top-20 size-64 rounded-full border border-[#201a16]/15" />
        <div className="absolute -right-4 -top-12 size-48 rounded-full border border-[#201a16]/20" />
        <div className="relative grid h-44 w-36 place-items-center bg-[#211b17] shadow-2xl sm:h-52 sm:w-40">
          <div className="absolute inset-x-3 top-3 h-px bg-[#c5a783]/50" />
          <div className="text-center">
            <Coffee className="mx-auto size-7 text-[#c5a783]" strokeWidth={1.2} />
            <p className="mt-3 font-serif text-2xl">91</p>
            <p className="mt-1 text-[8px] tracking-[0.22em] text-[#c5a783]">OCTANE</p>
            <p className="mt-4 text-[7px] tracking-[0.12em] text-white/50">KENYA · AB</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const NextCreativesVignette = () => (
  <div className="overflow-hidden rounded-xl border border-[#29312e] bg-[#101513] text-[#f4f4ed] shadow-[0_20px_60px_-25px_rgba(25,35,30,0.4)]">
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-[10px] tracking-wide text-white/50">
      <span>THE NEXT CREATIVES</span><span>STUDIO / HOME</span>
    </div>
    <div className="grid min-h-[280px] gap-6 p-6 sm:min-h-[320px] sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:p-9">
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#a8c2b3]">Software × creative</p>
        <h2 className="mt-3 max-w-md font-serif text-4xl leading-[0.98] sm:text-5xl">Build the system.<br />Tell the story.</h2>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">Engineering and creative direction, working as one studio.</p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#c5ef78] px-4 py-2 text-xs font-medium text-[#182014]">Start a project <ArrowUpRight className="size-3.5" /></div>
      </div>
      <div className="grid gap-2">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-[10px] text-[#a8c2b3]"><span>ENGINEERING</span><span>01 / SYSTEMS</span></div>
          <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">{[28, 48, 36, 64, 42, 76, 54, 88, 66, 100].map((height, i) => <span key={i} className="flex-1 rounded-t-sm bg-[#c5ef78]/70" style={{ height: `${height * 0.42}px` }} />)}</div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-[10px] text-[#a8c2b3]"><span>CREATIVE</span><span>02 / MEDIA</span></div>
          <div className="mt-3 flex h-12 items-center gap-2 rounded-md bg-gradient-to-r from-[#39443d] via-[#83836d] to-[#292d29] px-3"><span className="size-6 rounded-full border border-white/50" /><span className="h-px flex-1 bg-white/50" /><span className="text-[9px] tracking-wider text-white/70">FRAME 014</span></div>
        </div>
      </div>
    </div>
  </div>
);

export const WendellVignette = () => (
  <BrowserFrame label="tullone.com">
    <div className="grid min-h-[280px] sm:min-h-[320px] sm:grid-cols-[1fr_0.72fr]">
      <div className="flex flex-col justify-center p-6 sm:p-9">
        <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Interview prep & career coaching</p>
        <h2 className="mt-3 max-w-md font-serif text-4xl leading-[0.98] text-foreground sm:text-5xl">From application<br />to acceptance.</h2>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">Get ready for the conversations that open doors.</p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs text-background">Book an appointment <ArrowUpRight className="size-3.5" /></span>
      </div>
      <div className="flex flex-col justify-center gap-3 bg-[#e8e4db] p-5 sm:p-7">
        {[{ icon: GraduationCap, title: "Admissions", detail: "College applications" }, { icon: Sparkles, title: "Interview coaching", detail: "Practice with feedback" }, { icon: BookOpen, title: "Career preparation", detail: "Build your story" }].map(({ icon: Icon, title, detail }) => <div key={title} className="flex items-center gap-3 rounded-lg bg-[#f8f6f0] p-3"><span className="grid size-9 place-items-center rounded-full bg-[#ded8ca] text-[#48443b]"><Icon className="size-4" /></span><span><span className="block text-xs font-medium text-[#26241f]">{title}</span><span className="mt-0.5 block text-[10px] text-[#777268]">{detail}</span></span></div>)}
      </div>
    </div>
  </BrowserFrame>
);

export const WheresTheFunVignette = () => (
  <div className="grid min-h-[280px] overflow-hidden rounded-xl border border-border/70 bg-[#151719] text-white shadow-[0_20px_60px_-25px_rgba(20,25,28,0.45)] sm:min-h-[320px] sm:grid-cols-[0.85fr_1.15fr]">
    <div className="relative z-10 flex flex-col p-5 sm:p-7">
      <div className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-[#ff365e]"><MapPin className="size-4" /></span><span className="text-xs font-semibold tracking-wide">WHERE&apos;S THE FUN</span></div>
      <p className="mt-6 text-[10px] uppercase tracking-[0.18em] text-white/45">Local guide</p>
      <h2 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">Find your<br />next stop.</h2>
      <div className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-white/45"><Search className="size-3.5" /> Search sushi, coffee, tacos…</div>
      <div className="mt-3 flex gap-2 text-[9px]"><span className="rounded-full bg-white px-3 py-1.5 font-semibold text-[#1a1a1c]">ALL</span><span className="rounded-full border border-white/15 px-3 py-1.5 text-white/70"><span className="mr-1.5 inline-block size-1.5 rounded-full bg-[#ff365e]" />RESTAURANTS</span></div>
      <p className="mt-auto pt-4 text-[9px] tracking-[0.15em] text-white/40">DISCOVER LOCAL BUSINESSES</p>
    </div>
    <div className="relative min-h-40 overflow-hidden bg-[#222629]" aria-hidden="true">
      <div className="absolute inset-0 opacity-35" style={{ backgroundImage: "linear-gradient(26deg, transparent 45%, #76807a 46%, #76807a 47%, transparent 48%), linear-gradient(112deg, transparent 35%, #5d6964 36%, #5d6964 37%, transparent 38%), linear-gradient(158deg, transparent 68%, #69736e 69%, #69736e 70%, transparent 71%), linear-gradient(0deg, transparent 48%, #4f5a55 49%, #4f5a55 50%, transparent 51%)", backgroundSize: "150px 110px" }} />
      <div className="absolute left-[12%] top-[24%] rounded-md border border-white/10 bg-[#171a1b]/90 px-2.5 py-2 text-[9px] shadow-lg"><span className="block text-white/45">COFFEE</span><span className="mt-0.5 block">Daytrip Cafe</span></div>
      <div className="absolute left-[54%] top-[48%] rounded-md border border-white/10 bg-[#171a1b]/90 px-2.5 py-2 text-[9px] shadow-lg"><span className="block text-white/45">RESTAURANT</span><span className="mt-0.5 block">Local favorite</span></div>
      <MapPin className="absolute left-[43%] top-[24%] size-7 fill-[#ff365e] text-[#ff365e] drop-shadow-lg" />
      <MapPin className="absolute right-[12%] top-[18%] size-6 fill-[#ff365e] text-[#ff365e] drop-shadow-lg" />
      <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[9px] text-white/70">California</span>
    </div>
  </div>
);

export const RakuVignette = () => (
  <div className="overflow-hidden rounded-xl border border-[#26342b] bg-[#101713] text-[#f4f5ed] shadow-[0_20px_60px_-25px_rgba(25,45,30,0.4)]">
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-[10px] tracking-wide text-white/50"><span>RAKU</span><span>FIND FOOD THAT FITS</span></div>
    <div className="grid min-h-[280px] gap-6 p-6 sm:min-h-[320px] sm:grid-cols-[1fr_0.9fr] sm:items-center sm:p-9">
      <div><span className="inline-flex items-center gap-1.5 rounded-full bg-[#d6ff7d]/10 px-3 py-1.5 text-[10px] text-[#d6ff7d]"><MapPin className="size-3" /> Nearby, right now</span><h2 className="mt-4 font-serif text-4xl leading-[0.98] sm:text-5xl">Your diet&apos;s<br />new GPS.</h2><p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">Find calorie-friendly meals at the drive-thru, without guessing.</p><div className="mt-6 flex items-center gap-2 text-[10px] text-white/60"><span className="rounded-full bg-white/10 px-3 py-1.5">Free to browse</span><span>No account required</span></div></div>
      <div className="rounded-xl border border-white/10 bg-[#19221c] p-4">
        <div className="flex items-center justify-between"><div><p className="text-[10px] text-white/45">NEAR YOU</p><p className="mt-1 text-sm font-medium">Quick picks</p></div><Utensils className="size-4 text-[#d6ff7d]" /></div>
        <div className="mt-4 space-y-2"><div className="rounded-lg bg-[#222d25] p-3"><div className="flex items-center justify-between"><span className="text-xs">Grilled chicken bowl</span><span className="rounded-full bg-[#d6ff7d]/15 px-2 py-1 text-[9px] text-[#d6ff7d]">HIGH PROTEIN</span></div><p className="mt-2 text-[10px] text-white/45">420 cal <span className="px-1">·</span> $8.49</p></div><div className="grid grid-cols-3 gap-1.5">{["High protein", "Low carb", "Best value"].map((filter, index) => <span key={filter} className={`rounded-md px-2 py-2 text-center text-[9px] ${index === 0 ? "bg-[#d6ff7d] text-[#182018]" : "bg-white/5 text-white/60"}`}>{filter}</span>)}</div></div>
      </div>
    </div>
  </div>
);

export const ChristianaVignette = () => (
  <div className="overflow-hidden rounded-xl border border-[#48313c] bg-[#211821] text-[#fff8f2] shadow-[0_20px_60px_-25px_rgba(50,25,40,0.4)]">
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-[10px] tracking-wide text-white/55"><span>CHRISTIANA DANIELLE</span><span>ARTIST · SPEAKER · EDUCATOR</span></div>
    <div className="p-6 sm:p-9">
      <div className="grid gap-6 sm:grid-cols-[1fr_0.72fr] sm:items-end">
        <div><p className="text-[10px] uppercase tracking-[0.18em] text-[#eab8a5]">Music · Storytelling · Education</p><h2 className="mt-3 max-w-lg font-serif text-4xl leading-[0.98] sm:text-5xl">Healing begins where truth meets love.</h2><p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">Experiences that help people connect, heal, and grow.</p></div>
        <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg bg-[radial-gradient(ellipse_at_50%_45%,#c77968_0%,#754558_44%,#39263a_78%)] sm:h-40"><span className="absolute size-32 rounded-full border border-white/20" /><span className="absolute size-24 rounded-full border border-white/25" /><span className="relative grid size-14 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm"><Music2 className="size-5" /></span><span className="absolute bottom-3 right-3 text-[9px] tracking-[0.15em] text-white/65">LISTEN · WATCH · EXPLORE</span></div>
      </div>
      <div className="mt-6 grid gap-2 sm:grid-cols-3">{[{ icon: Music2, label: "Night of Healing", detail: "Live experience" }, { icon: Sparkles, label: "Emotive Intelligence", detail: "Talks & workshops" }, { icon: BookOpen, label: "Bloom Theory", detail: "Social-emotional learning" }].map(({ icon: Icon, label, detail }) => <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] p-3"><div className="flex items-center justify-between"><Icon className="size-4 text-[#eab8a5]" />{label === "Night of Healing" ? <Video className="size-3 text-white/35" /> : null}</div><p className="mt-3 text-xs font-medium">{label}</p><p className="mt-1 text-[10px] text-white/45">{detail}</p></div>)}</div>
    </div>
  </div>
);
