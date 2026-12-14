import React from "react";
import { C } from "../theme";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const Human: React.FC<{
  width?: number;
  hoodie?: string;
  skin?: string;
  hair?: string;
  armRaise?: number;
  mouthOpen?: boolean;
  phone?: boolean;
  cup?: boolean;
  style?: React.CSSProperties;
}> = ({
  width = 300,
  hoodie = C.pink,
  skin = "#F4C39B",
  hair = "#1B1B1B",
  armRaise = 0,
  mouthOpen = false,
  phone = true,
  cup = false,
  style,
}) => {
  const h = (width / 260) * 400;

  // left hand: bent up holding a phone, or hanging when empty-handed
  const lh = phone ? { x: 104, y: 250 } : { x: 78, y: 288 };
  const larm = phone ? "90,204 74,256 104,250" : "88,200 68,248 78,286";
  // right hand - swings from hanging down to up near the mouth
  const rh = {
    x: lerp(198, 158, armRaise),
    y: lerp(282, 178, armRaise),
  };
  const rElbow = {
    x: lerp(210, 206, armRaise),
    y: lerp(246, 236, armRaise),
  };

  return (
    <svg width={width} height={h} viewBox="0 0 260 400" style={{ overflow: "visible", ...style }}>
      <ellipse cx={130} cy={386} rx={78} ry={11} fill="rgba(17,17,17,0.16)" />

      {/* legs */}
      <rect x={106} y={294} width={24} height={74} rx={8} fill="#1E3A8A" stroke={C.ink} strokeWidth={4} />
      <rect x={132} y={294} width={24} height={74} rx={8} fill="#1E3A8A" stroke={C.ink} strokeWidth={4} />
      {/* shoes */}
      <rect x={92} y={360} width={44} height={22} rx={9} fill={C.white} stroke={C.ink} strokeWidth={4} />
      <rect x={126} y={360} width={44} height={22} rx={9} fill={C.white} stroke={C.ink} strokeWidth={4} />

      {/* right arm (behind body) */}
      <polyline
        points={`176,200 ${rElbow.x},${rElbow.y} ${rh.x},${rh.y}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={37}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={`176,200 ${rElbow.x},${rElbow.y} ${rh.x},${rh.y}`}
        fill="none"
        stroke={hoodie}
        strokeWidth={29}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* hoodie body */}
      <rect x={72} y={180} width={116} height={132} rx={18} fill={hoodie} stroke={C.ink} strokeWidth={4} />
      {/* hood + collar */}
      <path
        d="M96 186 q34 -14 68 0"
        fill="none"
        stroke={C.ink}
        strokeWidth={4}
      />
      <rect x={100} y={192} width={60} height={26} rx={12} fill={C.white} opacity={0.22} />
      {/* pocket */}
      <rect x={104} y={256} width={52} height={34} rx={9} fill="rgba(255,255,255,0.22)" stroke={C.ink} strokeWidth={3} />

      {/* left arm (in front, bent up holding phone) */}
      <polyline
        points={larm}
        fill="none"
        stroke={C.ink}
        strokeWidth={37}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={larm}
        fill="none"
        stroke={hoodie}
        strokeWidth={29}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* right hand + cup */}
      <circle cx={rh.x} cy={rh.y} r={12} fill={skin} stroke={C.ink} strokeWidth={4} />
      {cup && (
        <g transform={`rotate(${-8 + armRaise * 6} ${rh.x} ${rh.y})`}>
          <path
            d={`M${rh.x - 19} ${rh.y + 4} h38 l-6 46 h-26 z`}
            fill={C.white}
            stroke={C.ink}
            strokeWidth={4}
          />
          <rect x={rh.x - 22} y={rh.y - 4} width={44} height={11} rx={4} fill={C.ink} />
          <rect x={rh.x - 13} y={rh.y + 16} width={26} height={12} fill={C.orange} />
        </g>
      )}

      {/* left hand + phone */}
      <circle cx={lh.x} cy={lh.y} r={12} fill={skin} stroke={C.ink} strokeWidth={4} />
      {phone && (
        <g transform={`rotate(-14 ${lh.x} ${lh.y})`}>
          <rect x={lh.x - 14} y={lh.y - 26} width={28} height={50} rx={5} fill={C.ink} />
          <rect x={lh.x - 10} y={lh.y - 21} width={20} height={40} rx={2} fill={C.white} />
          <rect x={lh.x - 7} y={lh.y - 15} width={14} height={11} fill={C.green} />
        </g>
      )}

      {/* head */}
      <circle cx={130} cy={140} r={44} fill={skin} stroke={C.ink} strokeWidth={4} />
      <path
        d="M86 138 q2 -50 44 -50 q42 0 44 50 l-9 -5 q-5 -30 -35 -30 q-30 0 -35 30 z"
        fill={hair}
        stroke={C.ink}
        strokeWidth={4}
      />
      <rect x={106} y={130} width={10} height={13} rx={5} fill={C.ink} />
      <rect x={144} y={130} width={10} height={13} rx={5} fill={C.ink} />
      <circle cx={110} cy={133} r={2.4} fill="#fff" />
      <circle cx={148} cy={133} r={2.4} fill="#fff" />
      <ellipse cx={104} cy={154} rx={8} ry={4.5} fill={C.pink} opacity={0.5} />
      <ellipse cx={156} cy={154} rx={8} ry={4.5} fill={C.pink} opacity={0.5} />
      {mouthOpen ? (
        <ellipse cx={130} cy={164} rx={10} ry={8} fill={C.ink} />
      ) : (
        <path d="M119 162 q11 10 22 0" stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};
