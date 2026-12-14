import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { C, F } from "../theme";
import { Fonts } from "../components/Fonts";
import {
  Arrow,
  Bg,
  CaptionBar,
  Marquee,
  NeoBox,
  Pill,
  Price,
  Sfx,
  Sticker,
  Step,
  Tick,
  Title,
  drift,
  enter,
  pop,
  slam,
  Kicker,
  CropMarks,
} from "../components/ui";
import { Ghost } from "../components/Ghost";
import { ProductCard } from "../components/Site";
import { glitch, push, slam as slamCut, wipe } from "../components/transitions";

const timing = (frames = 12) =>
  springTiming({ config: { damping: 200, stiffness: 260, mass: 0.6 }, durationInFrames: frames });

/* ---------------- 01 — logo ---------------- */

const LogoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = slam(frame, fps, 0);
  const burst = Math.floor(frame / 2);
  const seed = Math.sin(burst * 91.7) * 3331.7;
  const r = seed - Math.floor(seed);
  const shift = frame < 26 ? (r - 0.5) * 34 : 0;

  return (
    <Bg color={C.paper}>
      <Marquee
        items={["PRE-ORDER OPEN", "BROWNIES", "BOLU", "BREAD", "LOBBY MNC UNIVERSITY"]}
        bg={C.pink}
        size={30}
        speed={3.6}
        rotate={-1.4}
        style={{ position: "absolute", top: 22, left: 0 }}
      />
      <div style={{ position: "absolute", left: 120, top: 128 }}>
        <Step n="01" label="Menu" />
      </div>
      <div style={{ position: "absolute", right: 116, top: 128, display: "flex", gap: 10 }}>
        <Pill bg={C.white}>EST. 2024</Pill>
        <Pill bg={C.yellow}>6 ITEM</Pill>
      </div>

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${1.5 - a * 0.5}) rotate(${(1 - a) * -5}deg) translate(${shift}px, ${shift * 0.2}px)`,
            opacity: Math.min(1, a * 2.2),
            position: "relative",
            filter: `drop-shadow(${18 * a}px ${18 * a}px 0 rgba(17,17,17,0.16))`,
          }}
        >
          <Img src={staticFile("logo.png")} style={{ width: 860 }} />
          {frame < 34 && (
            <>
              <Img
                src={staticFile("logo.png")}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: 860,
                  mixBlendMode: "multiply",
                  opacity: 0.5,
                  transform: `translateX(${-shift * 1.4}px)`,
                }}
              />
              <Img
                src={staticFile("logo.png")}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: 860,
                  mixBlendMode: "multiply",
                  opacity: 0.4,
                  transform: `translateX(${shift * 1.6}px)`,
                }}
              />
            </>
          )}
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          left: 150,
          bottom: 168,
          transform: `translateY(${interpolate(a, [0, 1], [50, 0])}px)`,
          opacity: a,
        }}
      >
        <Kicker>Kue rumahan · dibuat harian</Kicker>
      </div>
      <div style={{ position: "absolute", right: 132, bottom: 156 }}>
        <Sticker bg={C.blue} color={C.white} rotate={4} size={24}>
          SCAN · ORDER · AMBIL
        </Sticker>
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 26, width: "100%" }}>
        <Marquee
          items={["MARCO CAKE", "MNC UNIVERSITY", "BROWNIES · BOLU · BREAD"]}
          bg={C.yellow}
          color={C.ink}
          size={28}
          speed={2.4}
          reverse
          rotate={1.1}
        />
      </div>
      <CropMarks inset={26} />
      <Sfx name="thud" at={0} volume={0.75} />
      <Sfx name="glitch" at={3} volume={0.4} />
      <Sfx name="whoosh" at={30} volume={0.35} />
    </Bg>
  );
};

/* ---------------- 02 — matcha ---------------- */

const MatchaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const photo = pop(frame, fps, 0);
  const text = enter(frame, fps, 4);
  const price = enter(frame, fps, 16);

  return (
    <Bg color="#EAFBF2">
      <div style={{ position: "absolute", left: 110, top: 96 }}>
        <Step n="02" label="Signature" color={C.matcha} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 118,
          top: 208,
          transform: `translateX(${interpolate(photo, [0, 1], [-170, 0])}px) rotate(${-3 + drift(frame, 1.2, 0.035)}deg)`,
          opacity: photo,
        }}
      >
        <NeoBox style={{ width: 760, padding: 20 }} shadow={18}>
          <div style={{ position: "relative", overflow: "hidden", borderRadius: 6 }}>
            <Img
              src={staticFile("products/matcha.webp")}
              style={{
                width: 720,
                height: 610,
                objectFit: "cover",
                display: "block",
                transform: `scale(${1.06 + photo * 0.04})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 120,
                background: "linear-gradient(transparent, rgba(17,17,17,0.55))",
              }}
            />
            <div style={{ position: "absolute", left: 18, bottom: 16, display: "flex", gap: 10 }}>
              <Pill bg={C.yellow} size={19}>CUP 300ML</Pill>
              <Pill bg={C.white} size={19}>1 CUP</Pill>
            </div>
            <div style={{ position: "absolute", right: -6, top: -6 }}>
              <Sticker bg={C.matcha} color={C.white} size={20} rotate={5}>
                PROMO MATCHA
              </Sticker>
            </div>
          </div>
        </NeoBox>
      </div>

      <div
        style={{
          position: "absolute",
          left: 980,
          top: 210,
          width: 790,
          transform: `translateX(${interpolate(text, [0, 1], [100, 0])}px)`,
          opacity: text,
        }}
      >
        <Kicker color={C.matcha}>Paling dicari minggu ini</Kicker>
        <div style={{ marginTop: 12 }}>
          <Title text="BROWNIES" size={118} amount={0.45} />
        </div>
        <div style={{ marginTop: -6, display: "flex", alignItems: "flex-end", gap: 18 }}>
          <Title text="MATCHA" size={150} color={C.matcha} amount={0.75} />
          <div style={{ paddingBottom: 20 }}>
            <Sticker bg={C.pink} color={C.white} size={17} rotate={-7}>
              BEST SELLER
            </Sticker>
          </div>
        </div>
        <div style={{ fontFamily: F.body, fontSize: 38, fontWeight: 500, marginTop: 14, color: "#1F2937" }}>
          Matcha asli, topping melimpah, cup penuh sampai ujung.
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          {["MATCHA ASLI", "KEJU", "OREO", "KACANG"].map((t) => (
            <Pill key={t} bg={t === "MATCHA ASLI" ? C.matcha : C.white} size={17}
              style={t === "MATCHA ASLI" ? { color: C.white } : undefined}>
              {t}
            </Pill>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 30 }}>
          <div style={{ opacity: price, transform: `scale(${0.85 + price * 0.15})` }}>
            <Price value={15000} bg={C.matcha} size={78} />
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 19, lineHeight: 1.45, color: "#374151" }}>
            up to 300ml
            <br />
            per cup
          </div>
        </div>

        <div style={{ display: "flex", gap: 20, marginTop: 26 }}>
          <Tick color={C.matcha}>FRESH HARIAN</Tick>
          <Tick color={C.matcha}>TOPPING MELIMPAH</Tick>
        </div>
      </div>

      <div style={{ position: "absolute", right: 74, bottom: 48, opacity: text }}>
        <Ghost width={130} color="green" glitch={0.4} bob={5} flip />
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="pop" at={5} volume={0.55} />
      <Sfx name="ding" at={18} volume={0.3} />
    </Bg>
  );
};

/* ---------------- 03 — brownies 250 / 500 ---------------- */

const BrowniesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = pop(frame, fps, 0);
  const b = pop(frame, fps, 7);
  const c = enter(frame, fps, 15);

  return (
    <Bg color={C.cream}>
      <div style={{ position: "absolute", left: 110, top: 86, display: "flex", alignItems: "center", gap: 26 }}>
        <Step n="03" label="Best seller" color={C.pink} />
      </div>
      <div style={{ position: "absolute", left: 108, top: 140, display: "flex", alignItems: "center", gap: 22 }}>
        <Title text="BROWNIES COKLAT" size={92} amount={0.45} />
        <Sticker bg={C.pink} color={C.white} size={19} rotate={-5}>
          PALING LAKU
        </Sticker>
      </div>

      <div
        style={{
          position: "absolute",
          left: 138,
          top: 330,
          transform: `translateY(${interpolate(a, [0, 1], [140, 0])}px) rotate(${-2.2 + drift(frame, 0.8, 0.03)}deg)`,
          opacity: a,
        }}
      >
        <ProductCard
          img="products/brownies250.webp"
          name="Brownies Coklat"
          desc="Cup 250ml — 1 cup"
          price="Rp15.000"
          badge="250ML"
          badgeBg={C.ink}
          width={430}
          shadow={14}
        />
        <div style={{ position: "absolute", left: 20, top: -22 }}>
          <Sticker bg={C.yellow} color={C.ink} size={16} rotate={-4}>
            BUAT SENDIRI
          </Sticker>
        </div>
      </div>

      <div style={{ position: "absolute", left: 640, top: 424 }}>
        <div style={{ opacity: c, transform: `translateX(${(1 - c) * 40}px)` }}>
          <Arrow width={132} height={110} color={C.ink} />
        </div>
        <div style={{ marginTop: -4, opacity: c }}>
          <Sticker bg={C.blue} color={C.white} size={17} rotate={3}>
            +Rp15.000
          </Sticker>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 820,
          top: 350,
          transform: `translateY(${interpolate(b, [0, 1], [160, 0])}px) rotate(${1.8 - drift(frame, 0.8, 0.03, 2)}deg)`,
          opacity: b,
        }}
      >
        <ProductCard
          img="products/brownies500.webp"
          name="Brownies Coklat"
          desc="Cup 500ml — 1 cup"
          price="Rp30.000"
          badge="500ML"
          badgeBg={C.pink}
          width={430}
          shadow={14}
        />
        <div style={{ position: "absolute", left: 22, top: -22 }}>
          <Sticker bg={C.pink} color={C.white} size={16} rotate={4}>
            BUAT BERDUA
          </Sticker>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 96,
          top: 300,
          width: 420,
          opacity: c,
          transform: `translateX(${(1 - c) * 120}px)`,
        }}
      >
        <NeoBox bg={C.yellow} style={{ padding: 26 }} shadow={14}>
          <div style={{ fontFamily: F.display, fontSize: 60, fontWeight: 700, lineHeight: 0.95 }}>
            NAIK
            <br />
            KELAS?
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 18, marginTop: 12, lineHeight: 1.5 }}>
            Cup 500ml = 2 porsi.
            <br />
            Cuma tambah Rp15.000.
          </div>
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
            <Tick color={C.pink}>COKLAT PEKAT</Tick>
            <Tick color={C.pink}>TOPPING MELIMPAH</Tick>
            <Tick color={C.pink}>CUP BESAR</Tick>
          </div>
        </NeoBox>
      </div>
      <CaptionBar delay={22} bg={C.ink} style={{ position: "absolute", left: 112, bottom: 44 }} size={24}>
        PILIH UKURAN · 250ML ATAU 500ML
      </CaptionBar>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="pop" at={8} volume={0.5} />
      <Sfx name="pop" at={16} volume={0.4} />
    </Bg>
  );
};

/* ---------------- 04 — bolu ---------------- */

const BoluScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = pop(frame, fps, 0);
  const b = pop(frame, fps, 8);
  const c = enter(frame, fps, 14);

  const row = (
    img: string,
    name: string,
    desc: string,
    price: number,
    badge?: string,
    badgeBg?: string,
  ) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: 16,
        backgroundColor: C.white,
        border: `3px solid ${C.ink}`,
        borderRadius: 20,
        boxShadow: `8px 8px 0 ${C.ink}`,
      }}
    >
      <Img
        src={staticFile(img)}
        style={{ width: 150, height: 118, objectFit: "cover", border: `3px solid ${C.ink}`, borderRadius: 12 }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 28, lineHeight: 1.05 }}>{name}</div>
        <div style={{ fontFamily: F.mono, fontSize: 15, color: "#4B5563", marginTop: 6 }}>{desc}</div>
        {badge && (
          <span
            style={{
              display: "inline-block",
              marginTop: 8,
              background: badgeBg ?? C.orange,
              color: C.white,
              border: `2px solid ${C.ink}`,
              borderRadius: 999,
              padding: "2px 10px",
              fontFamily: F.mono,
              fontWeight: 800,
              fontSize: 12,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <Price value={price} bg={C.yellow} size={32} />
    </div>
  );

  return (
    <Bg color="#FFF6E6">
      <div style={{ position: "absolute", left: 110, top: 96 }}>
        <Step n="04" label="Bolu" color={C.orange} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 112,
          top: 200,
          transform: `scale(${0.9 + a * 0.1}) rotate(${2 - drift(frame, 1.1, 0.03)}deg)`,
          opacity: a,
        }}
      >
        <NeoBox bg={C.white} style={{ padding: 20 }} shadow={18}>
          <div style={{ position: "relative" }}>
            <Img
              src={staticFile("products/bolu.webp")}
              style={{ width: 700, height: 560, objectFit: "cover", display: "block", borderRadius: 6 }}
            />
            <div style={{ position: "absolute", left: 16, top: 16 }}>
              <Sticker bg={C.orange} color={C.white} size={18} rotate={-4}>
                LOYANG 7×22 CM
              </Sticker>
            </div>
            <div style={{ position: "absolute", right: 16, bottom: 16 }}>
              <Pill bg={C.yellow} size={20}>POTONG JADI 8</Pill>
            </div>
          </div>
        </NeoBox>
      </div>

      <div style={{ position: "absolute", right: 104, top: 150, width: 900 }}>
        <Kicker color={C.orange}>Untuk dibagi, bukan ditahan</Kicker>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginTop: 8 }}>
          <Title text="BOLU" size={150} amount={0.5} />
          <div style={{ paddingBottom: 18 }}>
            <Sticker bg={C.orange} color={C.white} size={18} rotate={-6}>
              WARGA + KANTOR
            </Sticker>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            marginTop: 30,
            opacity: b,
            transform: `translateY(${(1 - b) * 60}px)`,
          }}
        >
          {row("products/bolu.webp", "Bolu 7×22 cm", "Loyang 7×22 cm — original", 45000, "CLASSIC", C.orange)}
          {row("products/caramel.webp", "Bolu Caramel", "Bolu Caramel — 7×22 cm", 65000, "PREMIUM", C.pink)}
        </div>

        <div style={{ marginTop: 26, display: "flex", gap: 26, opacity: c }}>
          <Tick color={C.orange}>LEMBUT</Tick>
          <Tick color={C.orange}>WANGI</Tick>
          <Tick color={C.orange}>CUKUP 1 MEJA</Tick>
        </div>
      </div>

      <div style={{ position: "absolute", left: 118, bottom: 46, opacity: c }}>
        <CaptionBar bg={C.orange} color={C.white} delay={10} size={24}>
          BOLU · CARAMEL · 7×22 CM
        </CaptionBar>
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="pop" at={9} volume={0.5} />
      <Sfx name="ding" at={18} volume={0.3} />
    </Bg>
  );
};

/* ---------------- 05 — CTA ---------------- */

const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = slam(frame, fps, 0);
  const b = enter(frame, fps, 8);

  return (
    <Bg color={C.ink} grid={false}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.10) 1.5px, transparent 1.5px)",
          backgroundSize: "44px 44px",
          backgroundPosition: `${(frame * 0.6) % 44}px 0`,
        }}
      />
      <div style={{ position: "absolute", left: 120, top: 96 }}>
        <Step n="05" label="Order" color={C.yellow} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 130,
          top: 240,
          transform: `translateY(${(1 - a) * 90}px)`,
          opacity: a,
        }}
      >
        <Img src={staticFile("logo.png")} style={{ width: 520, filter: "drop-shadow(10px 10px 0 rgba(255,77,141,0.4))" }} />
        <div style={{ marginTop: 10 }}>
          <Sticker bg={C.pink} color={C.white} size={22} rotate={-3}>
            PRE-ORDER SEKARANG
          </Sticker>
        </div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
          <Tick color={C.yellow} size={19}>BROWNIES · BOLU · BREAD</Tick>
          <Tick color={C.yellow} size={19}>AMBIL DI BOOTH LOBBY MNC</Tick>
          <Tick color={C.yellow} size={19}>BAYAR QRIS / CASH</Tick>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 430,
          top: 220,
          transform: `scale(${a}) rotate(${-2 + drift(frame, 0.8, 0.035)}deg)`,
          opacity: a,
        }}
      >
        <NeoBox style={{ padding: 22 }} shadow={16}>
          <Img src={staticFile("qr-web.png")} style={{ width: 330, height: 330, objectFit: "contain" }} />
          <div
            style={{
              marginTop: 10,
              fontFamily: F.mono,
              fontWeight: 800,
              fontSize: 20,
              textAlign: "center",
              letterSpacing: "0.14em",
            }}
          >
            SCAN QR
          </div>
        </NeoBox>
      </div>

      <div style={{ position: "absolute", right: 560, top: 700, opacity: b }}>
        <div style={{ fontFamily: F.display, fontSize: 56, fontWeight: 700, color: C.white, textAlign: "center" }}>
          MARC0CAKE.PAGES.DEV
        </div>
        <div style={{ fontFamily: F.mono, fontSize: 18, color: "rgba(255,255,255,0.6)", textAlign: "center", marginTop: 6 }}>
          SCAN · ORDER · AMBIL · HAP
        </div>
      </div>

      <div style={{ position: "absolute", right: 96, bottom: 70 }}>
        <Ghost width={180} color="pink" glitch={0.8} flip />
      </div>

      <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%" }}>
        <Marquee
          items={["MARCO CAKE", "LOBBY MNC UNIVERSITY", "PRE-ORDER"]}
          bg={C.yellow}
          color={C.ink}
          size={30}
          speed={3}
          rotate={-0.8}
        />
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="ding" at={10} volume={0.5} />
      <Sfx name="pop" at={26} volume={0.35} />
    </Bg>
  );
};

/* ---------------- composition ---------------- */

export const V1Product: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.paper }}>
    <Fonts />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140}>
        <LogoScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slamCut()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={230}>
        <MatchaScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={push()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={220}>
        <BrowniesScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={220}>
        <BoluScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={glitch()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={138}>
        <CtaScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
