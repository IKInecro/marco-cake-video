import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { C, F, NEO } from "../theme";
import { Fonts } from "../components/Fonts";
import {
  Bg,
  CaptionBar,
  Kicker,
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
import { Human } from "../components/Human";
import { Phone, PhoneShot } from "../components/Site";
import { glitch, push, slam as slamCut, wipe } from "../components/transitions";

const timing = (frames = 12) =>
  springTiming({ config: { damping: 200, stiffness: 260, mass: 0.6 }, durationInFrames: frames });

/* ---------------- shared illustration ---------------- */

const Furniture: React.FC<{ bench?: boolean }> = ({ bench = true }) => (
  <>
    {bench && (
      <>
        <div style={{ position: "absolute", left: 150, bottom: 120, width: 470 }}>
          <div style={{ width: 470, height: 30, background: "#B45309", border: NEO.border }} />
          <div style={{ position: "absolute", left: 36, top: 30, width: 22, height: 54, background: C.ink }} />
          <div style={{ position: "absolute", right: 36, top: 30, width: 22, height: 54, background: C.ink }} />
        </div>
      </>
    )}
    <div style={{ position: "absolute", right: 150, bottom: 118 }}>
      <div style={{ width: 90, height: 70, background: C.orange, border: NEO.border, margin: "0 auto" }} />
      <div style={{ position: "absolute", left: -26, top: -70 }}>
        <div style={{ width: 90, height: 90, borderRadius: 99, background: C.matcha, border: NEO.border }} />
      </div>
      <div style={{ position: "absolute", left: 34, top: -110 }}>
        <div style={{ width: 74, height: 74, borderRadius: 99, background: "#15803D", border: NEO.border }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 108, top: 84 }}>
      <NeoBox bg={C.blue} style={{ padding: "10px 20px" }} shadow={6}>
        <div style={{ fontFamily: F.mono, color: C.white, fontWeight: 800, fontSize: 25, letterSpacing: "0.06em" }}>
          LOBBY · MNC UNIVERSITY
        </div>
      </NeoBox>
    </div>
  </>
);

const Tap: React.FC<{ at: number; x: number; y: number; color?: string }> = ({ at, x, y, color = C.pink }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame < at || p >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 70,
        height: 70,
        borderRadius: 99,
        border: `5px solid ${color}`,
        transform: `translate(-50%,-50%) scale(${0.4 + p * 1.8})`,
        opacity: 1 - p,
        zIndex: 12,
        pointerEvents: "none",
      }}
    />
  );
};

/* ---------------- 01 — campus ---------------- */

const Campus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = enter(frame, fps, 2);
  const b = enter(frame, fps, 8);
  const c = enter(frame, fps, 14);

  return (
    <Bg color="#F3F0FF">
      <Furniture bench={false} />
      <div style={{ position: "absolute", left: 1030, bottom: 150, transform: `translateY(${(1 - a) * 70}px)`, opacity: a }}>
        <Human width={390} phone armRaise={0.1} />
      </div>
      <div style={{ position: "absolute", left: 1470, bottom: 250, opacity: b }}>
        <Ghost width={210} color="blue" glitch={0.5} />
      </div>

      <div style={{ position: "absolute", left: 116, top: 200 }}>
        <Kicker color={C.blue}>12:30 · jam istirahat</Kicker>
        <div style={{ marginTop: 16 }}>
          <div style={{ opacity: a, transform: `translateX(${(1 - a) * -60}px)` }}>
            <Title text="TUGAS." size={110} amount={0.35} />
          </div>
          <div style={{ opacity: b, transform: `translateX(${(1 - b) * -60}px)`, marginTop: 2 }}>
            <Title text="LAPER." size={110} color={C.orange} amount={0.45} />
          </div>
          <div style={{ opacity: c, transform: `translateX(${(1 - c) * -60}px)`, marginTop: 2 }}>
            <Title text="BOKEK." size={110} color={C.pink} amount={0.55} />
          </div>
        </div>
        <div style={{ marginTop: 24, opacity: c }}>
          <Sticker bg={C.yellow} size={19} rotate={-3}>
            3 MASALAH · 1 SOLUSI
          </Sticker>
        </div>
      </div>

      <div style={{ position: "absolute", left: 116, bottom: 60 }}>
        <CaptionBar delay={18} size={24}>MAHASISWA · LOBBY MNC</CaptionBar>
      </div>
      <Sfx name="whoosh" at={0} volume={0.4} />
      <Sfx name="tick" at={16} volume={0.25} />
    </Bg>
  );
};

/* ---------------- 02 — scan, real mobile home ---------------- */

const PhoneHome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = enter(frame, fps, 0);
  const taps = enter(frame, fps, 20);

  return (
    <Bg color="#EDE9FE">
      <div style={{ position: "absolute", left: 118, top: 96 }}>
        <Step n="02" label="Scan QR" color={C.pink} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 230,
          top: 150,
          transform: `rotate(-3deg) translateY(${(1 - a) * 60 + drift(frame, 5, 0.045)}px)`,
          opacity: a,
        }}
      >
        <Phone width={430}>
          <PhoneShot name="m-home" width={430} />
          <Tap at={36} x={330} y={470} />
        </Phone>
      </div>

      <div style={{ position: "absolute", left: 800, top: 190, width: 960 }}>
        <Title text="SCAN." size={120} amount={0.4} />
        <div style={{ marginTop: 2 }}>
          <Title text="ORDER." size={120} color={C.pink} amount={0.5} />
        </div>
        <div style={{ marginTop: 2 }}>
          <Title text="AMBIL." size={120} color={C.blue} amount={0.6} />
        </div>

        <div style={{ fontFamily: F.body, fontSize: 32, fontWeight: 500, marginTop: 18, maxWidth: 820, lineHeight: 1.42 }}>
          Scan QR di meja atau poster, web MARCO CAKE langsung kebuka di HP.
        </div>

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14, opacity: taps }}>
          {[
            ["1", "SCAN QR", "kamera HP, tanpa install app"],
            ["2", "PILIH KUE", "brownies, bolu, atau bread"],
            ["3", "BAYAR QRIS", "ambil di booth lobby"],
          ].map(([n, t, d]) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 99,
                  background: C.ink,
                  color: C.white,
                  border: `3px solid ${C.ink}`,
                  fontFamily: F.mono,
                  fontWeight: 800,
                  fontSize: 18,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {n}
              </span>
              <span style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 23, width: 200 }}>{t}</span>
              <span style={{ fontFamily: F.body, fontSize: 23, color: "#4B5563" }}>{d}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", right: 92, bottom: 62 }}>
        <Ghost width={150} color="pink" glitch={0.6} flip />
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="tick" at={20} volume={0.3} />
      <Sfx name="pop" at={38} volume={0.3} />
    </Bg>
  );
};

/* ---------------- 03 — real mobile menu + variant ---------------- */

const PhoneMenu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = enter(frame, fps, 0);
  const modal = slam(frame, fps, 42);
  const call = enter(frame, fps, 60);
  const menuOffset = interpolate(frame, [0, 38], [0, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Bg color="#EAF2FF">
      <div style={{ position: "absolute", left: 118, top: 96 }}>
        <Step n="03" label="Pilih rasa" color={C.pink} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 230,
          top: 150,
          transform: `rotate(-3deg) translateY(${(1 - a) * 60}px)`,
          opacity: a,
        }}
      >
        <Phone width={430}>
          <PhoneShot name="m-menu" width={430} offsetY={menuOffset} />
          {frame < 44 && <Tap at={26} x={210} y={520} />}
          <div
            style={{
              position: "absolute",
              inset: 10,
              background: "rgba(17,17,17,0.5)",
              zIndex: 6,
              opacity: Math.min(1, modal * 1.4),
              borderRadius: 34,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 74,
              width: 390,
              zIndex: 7,
              opacity: Math.min(1, modal * 1.6),
              transform: `translateY(${(1 - modal) * 120}px) scale(${0.82 + modal * 0.18})`,
              transformOrigin: "50% 20%",
            }}
          >
            <Img
              src={staticFile("site/m-el-variant.png")}
              style={{ width: 390, display: "block", borderRadius: 24, boxShadow: `10px 10px 0 ${C.ink}` }}
            />
          </div>
        </Phone>
      </div>

      <div style={{ position: "absolute", left: 800, top: 180, width: 970 }}>
        <div>
          <Title text="PILIH" size={118} amount={0.4} />
          <div style={{ marginTop: 2 }}>
            <Title text="RASA." size={118} color={C.pink} amount={0.5} />
          </div>
          <div style={{ fontFamily: F.body, fontSize: 31, fontWeight: 500, marginTop: 18, maxWidth: 780, lineHeight: 1.42 }}>
            Tiap produk punya pilihan rasa dan topping sendiri. Tap satu, langsung masuk keranjang.
          </div>
          <div style={{ marginTop: 22, display: "flex", gap: 10 }}>
            {["MATCHA", "COKLAT", "STRAWBERRY", "KEJU"].map((t, i) => (
              <Pill key={t} bg={i === 0 ? C.matcha : C.white} size={17} style={i === 0 ? { color: C.white } : undefined}>
                {t}
              </Pill>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: 20,
            opacity: Math.max(0, Math.min(1, (frame - 40) / 8)),
            transform: `translateY(${(1 - call) * 30}px)`,
          }}
        >
          <Kicker color={C.pink}>Pilihan tersimpan</Kicker>
          <div style={{ marginTop: 12, display: "flex", gap: 14 }}>
            <Sticker bg={C.yellow} size={17} rotate={-2}>RASA: MATCHA</Sticker>
            <Sticker bg={C.blue} color={C.white} size={17} rotate={2}>TOPPING: KEJU</Sticker>
          </div>
          <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 18 }}>
            <Price value={15000} bg={C.yellow} size={50} />
            <span style={{ fontFamily: F.mono, fontSize: 16, fontWeight: 700, color: "#4B5563" }}>
              1 CUP · 300ML
            </span>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 800, bottom: 62 }}>
        <CaptionBar bg={C.ink} delay={54} size={24}>
          PILIH RASA → TOPPING → MAU INI!!
        </CaptionBar>
      </div>
      <Sfx name="whoosh" at={0} volume={0.4} />
      <Sfx name="tick" at={26} volume={0.35} />
      <Sfx name="pilih_pilih_rasaatautoping" at={44} volume={0.6} />
      <Sfx name="pop" at={60} volume={0.35} />
    </Bg>
  );
};

/* ---------------- 04 — real mobile cart ---------------- */

const PhoneCart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = enter(frame, fps, 0);
  const total = pop(frame, fps, 18);

  return (
    <Bg color="#FFF7E0">
      <div style={{ position: "absolute", left: 118, top: 96 }}>
        <Step n="04" label="Keranjang" color={C.orange} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 230,
          top: 150,
          transform: `rotate(-3deg) translateY(${(1 - a) * 60}px)`,
          opacity: a,
        }}
      >
        <Phone width={430}>
          <PhoneShot name="m-cart-clean" width={430} />
          <Tap at={22} x={370} y={820} />
        </Phone>
      </div>

      <div style={{ position: "absolute", left: 800, top: 200, width: 950 }}>
        <Title text="PESAN" size={118} amount={0.4} />
        <div style={{ marginTop: 2 }}>
          <Title text="SEKARANG." size={104} color={C.orange} amount={0.5} />
        </div>
        <div style={{ fontFamily: F.body, fontSize: 31, fontWeight: 500, marginTop: 18, maxWidth: 760, lineHeight: 1.42 }}>
          Total dihitung otomatis. Tinggal tap PESAN SEKARANG, pesanan masuk ke booth.
        </div>

        <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 20, opacity: total }}>
          <Price value={90000} bg={C.yellow} size={62} />
          <div style={{ fontFamily: F.mono, fontSize: 16, fontWeight: 700, color: "#4B5563" }}>
            TOTAL
            <br />
            6 CUP
          </div>
        </div>

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
          <Tick color={C.orange} size={19}>TAMBAH / KURANG QTY</Tick>
          <Tick color={C.orange} size={19}>CATATAN UNTUK BOOTH</Tick>
          <Tick color={C.orange} size={19}>PESAN SEKARANG → AMBIL</Tick>
        </div>
      </div>

      <div style={{ position: "absolute", right: 86, bottom: 56 }}>
        <Speak bg={C.orange} color={C.white} rotate={3} tail="none">
          <span style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 20 }}>STOCK REAL-TIME</span>
        </Speak>
      </div>
      <Sfx name="tambah-kurang-barang" at={8} volume={0.55} />
      <Sfx name="pop" at={20} volume={0.4} />
      <Sfx name="ding" at={36} volume={0.3} />
    </Bg>
  );
};

/* ---------------- 05 — finale ---------------- */

const Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = slam(frame, fps, 0);
  const b = enter(frame, fps, 10);

  const cards = [
    { img: "products/matcha.webp", name: "Brownies Matcha", desc: "up to 300ml", price: "Rp15.000", rotate: -4 },
    { img: "products/brownies500.webp", name: "Brownies 500ml", desc: "Cup 500ml", price: "Rp30.000", rotate: 2 },
    { img: "products/caramel.webp", name: "Bolu Caramel", desc: "7×22 cm", price: "Rp65.000", rotate: 5 },
  ];

  return (
    <Bg color={C.ink} grid={false}>
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.1) 1.5px, transparent 1.5px)",
          backgroundSize: "42px 42px",
          backgroundPosition: `${(frame * 0.5) % 42}px 0`,
        }}
      />
      <div style={{ position: "absolute", left: 118, top: 96 }}>
        <Step n="05" label="Penutup" color={C.yellow} />
      </div>

      <div style={{ position: "absolute", left: 118, top: 168, opacity: a, transform: `translateY(${(1 - a) * 60}px)` }}>
        <Title text="KAMU JUGA?" size={128} color={C.white} amount={0.55} />
        <div style={{ marginTop: 4 }}>
          <Title text="MARCO CAKE" size={86} color={C.yellow} amount={0.45} />
        </div>
        <div style={{ fontFamily: F.body, fontSize: 30, fontWeight: 500, color: "rgba(255,255,255,0.8)", marginTop: 14 }}>
          Brownies · Bolu · Bread — pre-order dari HP.
        </div>
      </div>

      <div style={{ position: "absolute", right: 118, top: 240, display: "flex", gap: 26 }}>
        {cards.map((c, i) => (
          <div
            key={c.name}
            style={{
              width: 270,
              transform: `rotate(${c.rotate + drift(frame, 1.2, 0.03, i)}deg) translateY(${(1 - b) * (60 + i * 20) + drift(frame, 8, 0.05, i * 2)}px)`,
              opacity: b,
            }}
          >
            <div
              style={{
                background: C.white,
                border: `3px solid ${C.ink}`,
                borderRadius: 20,
                boxShadow: `10px 10px 0 ${[C.pink, C.blue, C.orange][i]}`,
                padding: 10,
              }}
            >
              <Img src={staticFile(c.img)} style={{ width: 250, height: 200, objectFit: "cover", borderRadius: 12, border: `3px solid ${C.ink}` }} />
              <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 19, marginTop: 10, lineHeight: 1.1 }}>{c.name}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <span style={{ fontFamily: F.mono, fontSize: 12, color: "#4B5563" }}>{c.desc}</span>
                <span style={{ fontFamily: F.mono, fontWeight: 800, fontSize: 14, background: C.yellow, border: `2px solid ${C.ink}`, borderRadius: 99, padding: "1px 8px" }}>
                  {c.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 470,
          bottom: 300,
          opacity: b,
          transform: `rotate(${-2 + drift(frame, 0.6, 0.03)}deg) scale(${0.9 + b * 0.1})`,
        }}
      >
        <Sticker bg={C.yellow} color={C.ink} size={24} rotate={0}>
          BROWNIES · BOLU · BREAD · 6 MENU
        </Sticker>
      </div>

      <div style={{ position: "absolute", left: 118, bottom: 132, display: "flex", alignItems: "center", gap: 24, opacity: b }}>
        <NeoBox bg={C.white} style={{ padding: 10 }} shadow={8}>
          <Img src={staticFile("qr-web.png")} style={{ width: 150, height: 150, objectFit: "contain" }} />
        </NeoBox>
        <div>
          <Sticker bg={C.pink} color={C.white} size={22} rotate={-3}>
            SCAN · PRE-ORDER
          </Sticker>
          <div style={{ fontFamily: F.display, fontSize: 42, fontWeight: 700, color: C.white, marginTop: 12 }}>
            LOBBY MNC UNIVERSITY
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", right: 150, bottom: 70 }}>
        <Ghost width={220} color="pink" glitch={0.9} flip />
      </div>

      <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%" }}>
        <Marquee
          items={["MARCO CAKE", "PRE-ORDER", "LOBBY MNC UNIVERSITY"]}
          bg={C.yellow}
          color={C.ink}
          size={28}
          speed={3.2}
          rotate={-0.7}
        />
      </div>
      <Sfx name="whoosh" at={0} volume={0.45} />
      <Sfx name="ghost-touch2" at={10} volume={0.4} />
      <Sfx name="ding" at={24} volume={0.45} />
    </Bg>
  );
};

/* ---------------- composition ---------------- */

export const V3Story: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.paper }}>
    <Fonts />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={150}>
        <Campus />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={push()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={230}>
        <PhoneHome />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slamCut()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={240}>
        <PhoneMenu />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={190}>
        <PhoneCart />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={glitch()} timing={timing(12)} />
      <TransitionSeries.Sequence durationInFrames={138}>
        <Finale />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
