import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { C, F } from "../theme";
import { Fonts } from "../components/Fonts";
import {
  Bg,
  CaptionBar,
  Marquee,
  NeoBox,
  Pill,
  Price,
  Sfx,
  Speak,
  Sticker,
  Step,
  Tick,
  Title,
  drift,
  enter,
  pop,
  slam,
} from "../components/ui";
import { Ghost } from "../components/Ghost";
import { Browser, Cursor, SiteViewport } from "../components/Site";
import { glitch, push, slam as slamCut, wipe } from "../components/transitions";

const timing = (frames = 12) =>
  springTiming({ config: { damping: 200, stiffness: 260, mass: 0.6 }, durationInFrames: frames });

/* ---------------- 01 — ghost intro ---------------- */

const GhostIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = slam(frame, fps, 0);
  const b = pop(frame, fps, 8);

  return (
    <Bg color="#EDE9FE">
      <div style={{ position: "absolute", left: 118, top: 100 }}>
        <Step n="01" label="Kenalan dulu" color={C.pink} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 200,
          top: 250,
          transform: `scale(${0.55 + a * 0.45}) translateY(${drift(frame, 10, 0.05)}px)`,
          opacity: Math.min(1, a * 1.4),
        }}
      >
        <Ghost width={430} color="pink" glitch={1} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 730,
          top: 236,
          transform: `translateX(${interpolate(b, [0, 1], [90, 0])}px)`,
          opacity: b,
        }}
      >
        <Speak bg={C.white} rotate={-1.2}>
          <Title text="HALO." size={150} amount={0.9} />
          <div style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 23, letterSpacing: "0.1em", marginTop: 8 }}>
            MAU BROWNIES?
          </div>
        </Speak>
      </div>

      <div style={{ position: "absolute", left: 1040, top: 620, opacity: b }}>
        <div style={{ fontFamily: F.body, fontSize: 32, fontWeight: 500, color: "#374151", maxWidth: 640 }}>
          Aku penjaga web MARCO CAKE. Tinggal scan, pilih, bayar — beres.
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <Pill bg={C.pink} style={{ color: C.white }}>GHOST MODE</Pill>
          <Pill bg={C.yellow}>SCAN QR</Pill>
          <Pill bg={C.white}>NO ANTRE</Pill>
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%" }}>
        <Marquee
          items={["GLITCH", "GHOST", "CAKE", "MNC UNIVERSITY"]}
          bg={C.pink}
          color={C.white}
          size={28}
          speed={3.4}
          rotate={-0.8}
        />
      </div>
      <Sfx name="ghost-touch1" at={0} volume={0.55} />
      <Sfx name="glitch" at={4} volume={0.45} />
      <Sfx name="pop" at={10} volume={0.4} />
    </Bg>
  );
};

/* ---------------- 02 — scroll the real site ---------------- */

const WebScroll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = enter(frame, fps, 0);
  const t = interpolate(frame, [26, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.15, 1),
  });
  const scroll = interpolate(t, [0, 1], [0, -1680]);
  const cursorIn = interpolate(frame, [110, 148], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const click = frame >= 158 && frame < 170 ? 1 - (frame - 158) / 12 : 0;

  return (
    <Bg color="#EAF2FF">
      <div style={{ position: "absolute", left: 96, top: 118, width: 470 }}>
        <Step n="02" label="Buka web" color={C.blue} />
        <div style={{ marginTop: 22 }}>
          <Title text="WEB-NYA" size={96} amount={0.4} />
        </div>
        <div style={{ marginTop: 2 }}>
          <Title text="SEGINI." size={96} color={C.blue} amount={0.55} />
        </div>
        <div style={{ fontFamily: F.body, fontSize: 30, fontWeight: 500, marginTop: 20, lineHeight: 1.4, color: "#1F2937" }}>
          Semua menu, harga, dan QRIS ada di satu halaman. Scroll aja.
        </div>
        <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          <Tick color={C.blue} size={19}>MENU LENGKAP</Tick>
          <Tick color={C.blue} size={19}>HARGA TRANSPARAN</Tick>
          <Tick color={C.blue} size={19}>ORDER LANGSUNG</Tick>
        </div>

        <div style={{ marginTop: 30, width: 360 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F.mono, fontSize: 15, fontWeight: 800 }}>
            <span>SCROLL</span>
            <span>{Math.round(t * 100)}%</span>
          </div>
          <div style={{ height: 14, border: `3px solid ${C.ink}`, borderRadius: 99, marginTop: 6, background: C.white, overflow: "hidden" }}>
            <div style={{ width: `${t * 100}%`, height: "100%", background: C.blue }} />
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 640,
          top: 150,
          transform: `translateY(${(1 - open) * 120}px) scale(${0.94 + open * 0.06})`,
          opacity: open,
        }}
      >
        <Browser width={1180} url="marcocake.pages.dev" style={{ boxShadow: `18px 18px 0 ${C.blue}` }}>
          <SiteViewport shotWidth={1440} viewportWidth={1172} viewportHeight={660} scrollY={scroll} shot="home-full" />
        </Browser>
        <div style={{ position: "absolute", left: 700, top: 190, opacity: cursorIn }}>
          <div style={{ position: "absolute", left: -190, top: -60 }}>
            <Speak bg={C.yellow} rotate={2}>
              <span style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 20 }}>SCROLL ↓</span>
            </Speak>
          </div>
          <Cursor x={0} y={0} click={click} scale={1.5} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 96, bottom: 66 }}>
        <CaptionBar bg={C.blue} color={C.white} delay={12} size={24}>
          SCAN QR · WEB LANGSUNG KEBUKA
        </CaptionBar>
      </div>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="swipe" at={24} volume={0.35} />
      <Sfx name="tick" at={80} volume={0.25} />
      <Sfx name="tick" at={158} volume={0.35} />
    </Bg>
  );
};

/* ---------------- 03 — menu + real variant modal ---------------- */

const MenuVariant: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = enter(frame, fps, 0);
  const modal = slam(frame, fps, 26);
  const dim = interpolate(frame, [22, 44], [0, 0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const call1 = enter(frame, fps, 44);
  const call2 = enter(frame, fps, 52);
  const call3 = pop(frame, fps, 66);

  return (
    <Bg color="#EAF2FF">
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 84,
          transform: `scale(${0.92 + a * 0.08})`,
          opacity: a,
        }}
      >
        <Browser width={1600} url="marcocake.pages.dev/#menu">
          <div style={{ width: 1592, height: 830, overflow: "hidden", position: "relative" }}>
            <Img
              src={staticFile("site/menu.png")}
              style={{ width: 1592, display: "block", marginTop: -40 }}
            />
            <div style={{ position: "absolute", right: 18, top: 240, opacity: dim > 0.2 ? 0 : 1 }}>
              <Sticker bg={C.pink} color={C.white} size={18} rotate={-4}>
                KLIK MAU INI!!
              </Sticker>
            </div>
          </div>
        </Browser>
      </div>

      <AbsoluteFill style={{ backgroundColor: `rgba(17,17,17,${dim})` }} />
      <div style={{ position: "absolute", left: 60, top: 26 }}>
        <Step n="03" label="Pilih rasa" color={C.pink} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 660,
          top: 140,
          transform: `translateY(${(1 - modal) * 90}px) scale(${0.82 + modal * 0.18}) rotate(${(1 - modal) * -3}deg)`,
          opacity: Math.min(1, modal * 2),
        }}
      >
        <Img
          src={staticFile("site/el-variant.png")}
          style={{
            width: 610,
            borderRadius: 26,
            boxShadow: `20px 20px 0 ${C.ink}`,
            filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.35))",
          }}
        />
      </div>

      <div style={{ position: "absolute", left: 250, top: 340, opacity: call1, transform: `translateX(${(1 - call1) * -50}px)` }}>
        <Speak bg={C.white} rotate={-2}>
          <div style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 19 }}>
            <span style={{ background: C.pink, color: C.white, borderRadius: 99, padding: "2px 9px", marginRight: 8 }}>1</span>
            PILIH RASA
          </div>
        </Speak>
      </div>
      <div style={{ position: "absolute", left: 250, top: 460, opacity: call2, transform: `translateX(${(1 - call2) * -50}px)` }}>
        <Speak bg={C.yellow} rotate={1.5}>
          <div style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 19 }}>
            <span style={{ background: C.ink, color: C.white, borderRadius: 99, padding: "2px 9px", marginRight: 8 }}>2</span>
            PILIHAN KAMU
          </div>
        </Speak>
      </div>
      <div style={{ position: "absolute", right: 210, top: 630, opacity: call3, transform: `rotate(${call3 * 3 - 3}deg) scale(${0.6 + call3 * 0.4})` }}>
        <Sticker bg={C.pink} color={C.white} size={26} rotate={-3}>
          3 · MAU INI!!
        </Sticker>
      </div>

      <div style={{ position: "absolute", left: 700, bottom: 58 }}>
        <CaptionBar bg={C.ink} delay={60} size={24}>
          TAP TAP · RASA + TOPPING KETURUT
        </CaptionBar>
      </div>
      <Sfx name="whoosh" at={0} volume={0.4} />
      <Sfx name="pilih_pilih_rasaatautoping" at={28} volume={0.6} />
      <Sfx name="pop" at={50} volume={0.4} />
      <Sfx name="tick" at={68} volume={0.3} />
    </Bg>
  );
};

/* ---------------- 04 — cart drawer ---------------- */

const CartScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = enter(frame, fps, 0);
  const slide = slam(frame, fps, 8);
  const total = pop(frame, fps, 26);

  return (
    <Bg color="#FFF7E0">
      <div style={{ position: "absolute", left: 96, top: 110 }}>
        <Step n="04" label="Keranjang" color={C.yellow} />
        <div style={{ marginTop: 20 }}>
          <Title text="CHECKOUT" size={94} amount={0.4} />
        </div>
        <div style={{ marginTop: 2 }}>
          <Title text="3 TAP." size={94} color={C.orange} amount={0.5} />
        </div>
        <div style={{ fontFamily: F.body, fontSize: 30, fontWeight: 500, marginTop: 18, maxWidth: 520, lineHeight: 1.4 }}>
          Total dihitung otomatis. Tinggal konfirmasi, ambil di booth.
        </div>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
          <Tick color={C.orange} size={19}>TOTAL OTOMATIS</Tick>
          <Tick color={C.orange} size={19}>TAMBAH / KURANG QTY</Tick>
          <Tick color={C.orange} size={19}>PESAN SEKARANG</Tick>
        </div>
        <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 16, opacity: total, transform: `scale(${0.85 + total * 0.15})`, transformOrigin: "left center" }}>
          <Price value={120000} bg={C.yellow} size={54} />
          <span style={{ fontFamily: F.mono, fontSize: 16, fontWeight: 700, color: "#4B5563" }}>TOTAL<br />PESANAN</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 660, top: 90, opacity: a, transform: `scale(${0.94 + a * 0.06}) rotate(-1.4deg)` }}>
        <Browser width={980} url="marcocake.pages.dev/#menu">
          <div style={{ width: 972, height: 760, overflow: "hidden", position: "relative" }}>
            <Img src={staticFile("site/menu.png")} style={{ width: 972, marginTop: -30 }} />
            <AbsoluteFill style={{ backgroundColor: "rgba(17,17,17,0.5)" }} />
          </div>
        </Browser>
      </div>

      <div
        style={{
          position: "absolute",
          right: 180,
          top: 70,
          transform: `translateX(${(1 - slide) * 460}px)`,
          opacity: Math.min(1, slide * 1.6),
        }}
      >
        <div style={{ position: "absolute", left: -118, top: -4 }}>
          <Sticker bg={C.pink} color={C.white} size={18} rotate={-8}>
            KERANJANG
          </Sticker>
        </div>
        <Img
          src={staticFile("site/el-cart.png")}
          style={{
            width: 392,
            borderRadius: 16,
            border: `4px solid ${C.ink}`,
            boxShadow: `14px 14px 0 ${C.ink}`,
            display: "block",
          }}
        />
      </div>

      <div style={{ position: "absolute", right: 250, top: 520, opacity: total, transform: `translateY(${(1 - total) * 30}px) rotate(3deg)` }}>
        <Speak bg={C.yellow} rotate={0} tail="none">
          <span style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 18 }}>
            TOTAL & STOCK
            <br />
            OTOMATIS
          </span>
        </Speak>
      </div>

      <Sfx name="swipe" at={6} volume={0.45} />
      <Sfx name="tambah-kurang-barang" at={30} volume={0.5} />
      <Sfx name="ding" at={44} volume={0.3} />
    </Bg>
  );
};

/* ---------------- 05 — success ---------------- */

const SuccessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = slam(frame, fps, 0);
  const b = enter(frame, fps, 8);
  const chomp = Math.floor(frame / 5) % 2;

  return (
    <Bg color="#ECFDF3">
      <div style={{ position: "absolute", left: 118, top: 100 }}>
        <Step n="05" label="Selesai" color={C.green} />
      </div>

      <div style={{ position: "absolute", left: 130, top: 240, transform: `translateY(${(1 - a) * 80}px)`, opacity: a }}>
        <div style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 20, letterSpacing: "0.16em", color: "#15803D" }}>
          PESANAN MASUK
        </div>
        <Title text="DITERIMA!" size={132} amount={0.5} />
        <div style={{ fontFamily: F.body, fontSize: 32, fontWeight: 500, marginTop: 12, maxWidth: 700, lineHeight: 1.4 }}>
          Tunjukkan halaman ini di booth, atau tunggu nama kamu dipanggil.
        </div>

        <div style={{ marginTop: 28, display: "flex", gap: 26, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 99,
                    background: C.ink,
                    opacity: frame > 20 + i * 4 ? 1 : 0.2,
                  }}
                />
              ))}
            </div>
            <Img
              src={staticFile("pacman.png")}
              style={{
                width: 64,
                height: 64,
                objectFit: "contain",
                imageRendering: "pixelated",
                transform: `scaleX(${chomp ? -1 : 1}) translateX(${drift(frame, 4, 0.08)}px)`,
              }}
            />
          </div>
          <Pill bg={C.white}>ORDER ID #MC-024</Pill>
        </div>

        <div style={{ marginTop: 32, display: "flex", gap: 24, alignItems: "center" }}>
          <NeoBox style={{ padding: 14 }} shadow={10}>
            <Img src={staticFile("qris.webp")} style={{ width: 220, height: 220, objectFit: "contain" }} />
            <div style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 16, textAlign: "center", marginTop: 6 }}>
              QRIS · BAYAR
            </div>
          </NeoBox>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Tick color={C.green} size={19}>BAYAR QRIS / CASH</Tick>
            <Tick color={C.green} size={19}>AMBIL DI LOBBY MNC</Tick>
            <Tick color={C.green} size={19}>SIAP ± 10 MENIT</Tick>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", right: 150, top: 170, transform: `scale(${0.7 + b * 0.3}) rotate(${2 - drift(frame, 1.4, 0.03)}deg)`, opacity: b }}>
        <NeoBox bg={C.green} style={{ padding: "24px 30px" }} shadow={16}>
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 62, color: C.white, lineHeight: 0.95 }}>
            PESANAN
            <br />
            TERKIRIM
          </div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 17, color: "rgba(255,255,255,0.85)", marginTop: 10 }}>
            MARCO CAKE · MNC UNIVERSITY
          </div>
        </NeoBox>
      </div>

      <div
        style={{
          position: "absolute",
          right: 452,
          top: 520,
          width: 452,
          opacity: b,
          transform: `translateY(${(1 - b) * 60}px) rotate(${-1.2 + drift(frame, 0.7, 0.03)}deg)`,
        }}
      >
        <div
          style={{
            background: C.white,
            border: `3px solid ${C.ink}`,
            borderRadius: 18,
            boxShadow: `12px 12px 0 ${C.ink}`,
            padding: "20px 24px 18px",
            fontFamily: F.mono,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 17, letterSpacing: "0.08em" }}>
            <span>STRUK PRE-ORDER</span>
            <span>#MC-024</span>
          </div>
          <div style={{ borderTop: "3px dashed #9CA3AF", margin: "12px 0" }} />
          {[
            ["Brownies Matcha ×3", "45.000"],
            ["Brownies 250ml ×5", "75.000"],
          ].map(([n, p]) => (
            <div key={n} style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 700, marginBottom: 8 }}>
              <span>{n}</span>
              <span>{p}</span>
            </div>
          ))}
          <div style={{ borderTop: "3px dashed #9CA3AF", margin: "10px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 800 }}>
            <span style={{ fontSize: 16 }}>TOTAL</span>
            <span style={{ fontSize: 26, background: C.yellow, border: `3px solid ${C.ink}`, borderRadius: 8, padding: "0 10px" }}>
              Rp120.000
            </span>
          </div>
          <div style={{ fontSize: 13, color: "#4B5563", marginTop: 12 }}>AMBIL: BOOTH LOBBY MNC UNIVERSITY</div>
        </div>
      </div>

      <div style={{ position: "absolute", right: 150, bottom: 118 }}>
        <Ghost width={160} color="yellow" glitch={0.6} bob={6} />
      </div>

      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 740 + ((i * 137) % 940),
            top: 700 + ((i * 91) % 260),
            width: 14,
            height: 14,
            background: [C.pink, C.yellow, C.blue, C.green][i % 4],
            border: `2px solid ${C.ink}`,
            transform: `rotate(${frame * 2 + i * 40}deg)`,
            opacity: 0.85,
          }}
        />
      ))}

      <CaptionBar delay={26} bg={C.ink} size={23} style={{ position: "absolute", left: 130, bottom: 46 }}>
        SIMPAN BUKTI · TUNJUKKAN DI BOOTH
      </CaptionBar>
      <Sfx name="pesanan-terkirim" at={4} volume={0.55} />
      <Sfx name="ding" at={26} volume={0.4} />
    </Bg>
  );
};

/* ---------------- composition ---------------- */

export const V2Web: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.paper }}>
    <Fonts />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140}>
        <GhostIntro />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={glitch()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={240}>
        <WebScroll />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slamCut()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={240}>
        <MenuVariant />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={push()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={190}>
        <CartScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={138}>
        <SuccessScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
