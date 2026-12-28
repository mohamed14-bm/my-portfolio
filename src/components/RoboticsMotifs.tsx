// Precision CAD-blueprint background motifs with continuous living mechanical motion,
// inspired by Delta Team's robotics visual language and harmonized with this portfolio's palette.
export type RoboticsMotifKind =
  | "microcontroller"
  | "quadcopter"
  | "vtol-drone"
  | "hexacopter-uav"
  | "rover"
  | "robot-arm"
  | "quadruped-robot"
  | "rf-telemetry"
  | "calculus"
  | "pid-telemetry"
  | "lidar-slam"
  | "signal-grid"
  | "arena-path"
  | "team-network"
  | "connector"
  | "mechatronic";

const ESP_PIN_Y = Array.from({ length: 16 }, (_, i) => 102 + i * 13);
const ESP_LEFT_LABELS = ["3V3", "3V3", "RST", "IO4", "IO5", "IO6", "IO7", "IO15", "IO16", "IO17", "IO18", "IO8", "SDA", "SCL", "IO46", "GND"];
const ESP_RIGHT_LABELS = ["GND", "TX", "RX", "IO1", "IO2", "IO42", "IO41", "IO40", "IO39", "IO38", "IO37", "PWM1", "PWM2", "PWM3", "IO0", "GND"];

function QuadRotor({
  cx,
  cy,
  angle,
  scale = 1,
  primaryNode = false,
  ccw = false,
}: {
  cx: number;
  cy: number;
  angle: number;
  scale?: number;
  primaryNode?: boolean;
  ccw?: boolean;
}) {
  const statorSlots = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  const mountBolts = [45, 135, 225, 315];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {/* Outer rotor sweep & slipstream arcs */}
      <circle
        className={`motif-fine ${ccw ? "motif-rotor-ring-ccw" : "motif-rotor-ring"}`}
        cx="0"
        cy="0"
        r="63"
      />
      <path className="motif-accent motif-slipstream" d="M -48 -30 A 56 56 0 0 1 36 -43" />
      <path className="motif-accent motif-slipstream" d="M 48 30 A 56 56 0 0 1 -36 43" />

      {/* 4-bolt M3 motor mounting flange */}
      <circle className="motif-core" cx="0" cy="0" r="21.5" />
      {mountBolts.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={`mb-${deg}`}
            cx={Math.cos(rad) * 18.2}
            cy={Math.sin(rad) * 18.2}
            r="1.7"
            className="motif-detail"
          />
        );
      })}

      {/* Brushless outrunner bell & 12 radial copper stator winding slots */}
      <circle className="motif-core" cx="0" cy="0" r="14.5" />
      <circle className="motif-detail" cx="0" cy="0" r="9.8" />
      {statorSlots.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`ss-${deg}`}
            x1={Math.cos(rad) * 6.6}
            y1={Math.sin(rad) * 6.6}
            x2={Math.cos(rad) * 12.6}
            y2={Math.sin(rad) * 12.6}
            className="motif-detail"
          />
        );
      })}

      {/* Spinning twin-blade airfoil propeller assembly + motion blur arcs */}
      <g transform={`rotate(${angle})`}>
        <g className={ccw ? "motif-prop-fast-ccw" : "motif-prop-fast-cw"}>
          <circle className="motif-accent" cx="0" cy="0" r="52" strokeDasharray="48 115" />
          <path
            className="motif-core"
            d="M 3 -3 C 18 -10 43 -9 59 -2 C 61 -1 61 2 58 3 C 42 7 18 5 3 3 Z"
          />
          <path
            className="motif-core"
            d="M -3 3 C -18 10 -43 9 -59 2 C -61 1 -61 -2 -58 -3 C -42 -7 -18 -5 -3 -3 Z"
          />
          {/* Airfoil pitch-rib detail lines */}
          <path className="motif-detail" d="M 16 -6.2 L 15.5 3.6 M 30 -7.2 L 29.5 4.4 M 44 -5.8 L 43.8 3.6" />
          <path className="motif-detail" d="M -16 6.2 L -15.5 -3.6 M -30 7.2 L -29.5 -4.4 M -44 5.8 L -43.8 -3.6" />
          <path
            className="motif-detail"
            d="M -3 -3 C -10 -18 -9 -43 -2 -59 C -1 -61 2 -61 3 -58 C 7 -42 5 -18 3 -3 Z"
          />
          <path
            className="motif-detail"
            d="M 3 3 C 10 18 9 43 2 59 C 1 61 -2 61 -3 58 C -7 42 -5 18 -3 3 Z"
          />
          {/* Machined prop clamping plate & blade root lines */}
          <rect x="-12" y="-3.2" width="24" height="6.4" rx="2.5" className="motif-core" />
          <path className="motif-detail" d="M -15 0 H 15" />
        </g>
      </g>

      {/* Serrated M5 locknut hub */}
      <polygon
        points="0,-5.4 4.7,-2.7 4.7,2.7 0,5.4 -4.7,2.7 -4.7,-2.7"
        className="motif-core"
      />
      <circle
        className={primaryNode ? "motif-node" : "motif-detail"}
        cx="0"
        cy="0"
        r={primaryNode ? "2.8" : "2.4"}
      />
    </g>
  );
}

function HexRotor({
  cx,
  cy,
  armX,
  armY,
  bladeFlip = 1,
  primaryNode = false,
}: {
  cx: number;
  cy: number;
  armX: number;
  armY: number;
  bladeFlip?: 1 | -1;
  primaryNode?: boolean;
}) {
  const dx = cx - armX;
  const dy = cy + 4 - armY;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  // Arm root clamp collar & motor-mount clamp collar positions
  const r1x = armX + ux * 11;
  const r1y = armY + uy * 11;
  const m1x = cx - ux * 16;
  const m1y = cy + 4 - uy * 16;
  return (
    <g>
      {/* Cylindrical carbon boom tube */}
      <path
        className="motif-line"
        d={`M ${armX} ${armY - 3.2} L ${cx} ${cy + 1.8} M ${armX} ${armY + 3.2} L ${cx} ${cy + 7.2}`}
      />
      {/* Arm root tube clamp collar + dual pinch bolts */}
      <line
        x1={r1x - px * 5.2}
        y1={r1y - py * 5.2}
        x2={r1x + px * 5.2}
        y2={r1y + py * 5.2}
        className="motif-core"
        strokeWidth="3.2"
      />
      <circle cx={r1x + px * 2.5} cy={r1y + py * 2.5} r="1.2" className="motif-detail" />
      <circle cx={r1x - px * 2.5} cy={r1y - py * 2.5} r="1.2" className="motif-detail" />

      {/* Motor-mount tube clamp collar + inline motor-wire entry grommet */}
      <line
        x1={m1x - px * 5}
        y1={m1y - py * 5}
        x2={m1x + px * 5}
        y2={m1y + py * 5}
        className="motif-core"
        strokeWidth="2.8"
      />
      <path
        className="motif-detail"
        d={`M ${m1x} ${m1y + 3.5} Q ${(m1x + cx) / 2} ${cy + 11.5} ${cx - ux * 6} ${cy + 7}`}
      />

      {/* Rotor downwash thrust rings */}
      <path
        className="motif-accent motif-downwash-pulse"
        d={`M ${cx - 26} ${cy + 13} A 28 7 0 0 0 ${cx + 26} ${cy + 13}`}
      />
      <ellipse
        className={`motif-fine ${bladeFlip === 1 ? "motif-rotor-ring" : "motif-rotor-ring-ccw"}`}
        cx={cx}
        cy={cy - 5}
        rx="52"
        ry="19"
      />

      {/* Brushless outrunner bell housing with vertical cooling fins */}
      <rect className="motif-core" x={cx - 10} y={cy - 3} width="20" height="11" rx="3" />
      <path
        className="motif-detail"
        d={`M ${cx - 6} ${cy - 1} V ${cy + 7} M ${cx - 2} ${cy} V ${cy + 7.5} M ${cx + 2} ${cy} V ${cy + 7.5} M ${cx + 6} ${cy - 1} V ${cy + 7}`}
      />
      <ellipse className="motif-core" cx={cx} cy={cy - 3} rx="10" ry="3.8" />
      <ellipse className="motif-detail" cx={cx} cy={cy - 3} rx="5.5" ry="2.1" />

      {/* 3D foreshortened spinning folding-propeller plane */}
      <g transform={`translate(${cx} ${cy - 5}) scale(1 0.365)`}>
        <g className={bladeFlip === 1 ? "motif-prop-fast-cw" : "motif-prop-fast-ccw"}>
          <circle className="motif-accent" cx="0" cy="0" r="46" strokeDasharray="44 100" />
          <path
            className="motif-core"
            d="M 2 -3.5 C 16 -12 36 -11 49 -2.5 C 51 -1 51 1.5 48 3 C 35 8 16 6 2 3.5 Z"
          />
          <path
            className="motif-core"
            d="M -2 3.5 C -16 12 -36 11 -49 2.5 C -51 1 -51 -1.5 -48 -3 C -35 -8 -16 -6 -2 -3.5 Z"
          />
          <path className="motif-detail" d="M 18 -7 V 5 M 33 -8 V 4.5 M -18 7 V -5 M -33 8 V -4.5" />
          <path
            className="motif-detail"
            d="M -3.5 -2 C -10 -16 -9 -35 -2 -47 C 0 -49 2 -49 3 -46 C 7 -34 5 -16 3.5 -2 Z"
          />
          <path
            className="motif-detail"
            d="M 3.5 2 C 10 16 9 35 2 47 C 0 49 -2 49 -3 46 C -7 34 -5 16 -3.5 2 Z"
          />
          {/* Folding prop yoke & blade-root pivot pins */}
          <rect x="-11" y="-3.2" width="22" height="6.4" rx="2.5" className="motif-core" />
          <circle cx="-7.5" cy="0" r="2" className="motif-detail" />
          <circle cx="7.5" cy="0" r="2" className="motif-detail" />
        </g>
      </g>
      <circle
        className={primaryNode ? "motif-node" : "motif-detail"}
        cx={cx}
        cy={cy - 5}
        r={primaryNode ? "3.4" : "2.6"}
      />
    </g>
  );
}

function RoverWheel({
  cx,
  cy,
  primaryNode = false,
}: {
  cx: number;
  cy: number;
  primaryNode?: boolean;
}) {
  const grousers = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);
  const beadlocks = Array.from({ length: 6 }, (_, i) => (i * 360) / 6);
  return (
    <g>
      <circle className="motif-fine motif-rotor-ring" cx={cx} cy={cy} r="43" />

      {/* 16 radial chevron/grouser tread lugs */}
      {grousers.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={`gr-${deg}`}
            x1={cx + Math.cos(rad) * 34.5}
            y1={cy + Math.sin(rad) * 34.5}
            x2={cx + Math.cos(rad) * 39.2}
            y2={cy + Math.sin(rad) * 39.2}
            className="motif-line"
            strokeWidth="1.9"
          />
        );
      })}

      {/* Outer rubber tire carcass & beadlock rim ring */}
      <circle className="motif-core" cx={cx} cy={cy} r="35.5" />
      <circle className="motif-detail" cx={cx} cy={cy} r="30.5" />
      <circle className="motif-line" cx={cx} cy={cy} r="23.5" />

      {/* 6-bolt beadlock rim bolts + planetary in-wheel hub motor spokes */}
      <g transform={`translate(${cx} ${cy})`}>
        <g className="motif-detail motif-wheel-spin">
          <path d="M -23 0 H 23" />
          <path d="M -11.5 -19.9 L 11.5 19.9" />
          <path d="M 11.5 -19.9 L -11.5 19.9" />
          <circle cx="0" cy="0" r="16" className="motif-fine" />
          {beadlocks.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={`bl-${deg}`}
                cx={Math.cos(rad) * 26.8}
                cy={Math.sin(rad) * 26.8}
                r="1.7"
                className="motif-detail"
              />
            );
          })}
          {/* Planetary hub cap bolts */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={`hb-${deg}`}
                cx={Math.cos(rad) * 7.2}
                cy={Math.sin(rad) * 7.2}
                r="1.1"
                className="motif-detail"
              />
            );
          })}
        </g>
      </g>

      {/* Center hub motor housing */}
      <circle className="motif-core" cx={cx} cy={cy} r="10.8" />
      <circle
        className={primaryNode ? "motif-node" : "motif-detail"}
        cx={cx}
        cy={cy}
        r={primaryNode ? "3.8" : "3"}
      />

      {/* Upper steering knuckle fork / clevis detail */}
      <path
        className="motif-detail"
        d={`M ${cx - 8} ${cy - 34} V ${cy - 44} H ${cx + 8} V ${cy - 34}`}
      />
      <circle cx={cx} cy={cy - 44} r="2.2" className="motif-detail" />
    </g>
  );
}

export function RoboticsMotif({
  kind,
  className = "",
}: {
  kind: RoboticsMotifKind;
  className?: string;
}) {
  const frameClass = `robotics-motif robotics-motif-${kind} ${className}`;

  if (kind === "microcontroller") {
    return (
      <svg className={frameClass} viewBox="0 0 460 360" aria-hidden="true" focusable="false">
        {/* Pulsing 2.4 GHz Wi-Fi / BLE RF emission arcs above PCB antenna */}
        <g className="motif-accent">
          <path className="motif-lidar-wave-1" d="M 183 25 A 28 14 0 0 1 227 25" />
          <path className="motif-lidar-wave-2" d="M 167 16 A 44 21 0 0 1 243 16" />
        </g>

        {/* PCB Outline: ESP32-S3-DevKitC-1 */}
        <rect x="118" y="34" width="174" height="304" rx="10" className="motif-core" />
        <rect x="123" y="39" width="164" height="294" rx="7" className="motif-detail" />

        {/* Corner mounting holes */}
        {[
          [131, 47],
          [279, 47],
          [131, 325],
          [279, 325],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="6.2" className="motif-core" />
            <circle cx={x} cy={y} r="3.2" className="motif-detail" />
          </g>
        ))}

        {/* ESP32-S3-WROOM-1 Module substrate */}
        <rect x="150" y="39" width="110" height="142" rx="2.5" className="motif-core" />
        <line x1="150" y1="78" x2="260" y2="78" className="motif-fine" />
        <text x="156" y="48" className="motif-label" fontSize="4.8">ANT KEEP-OUT</text>

        {/* Serpentine 2.4 GHz PCB meander antenna */}
        <path
          d="M 164 72 L 164 53 L 176 53 L 176 68 L 188 68 L 188 53 L 200 53 L 200 68 L 212 68 L 212 53 L 224 53 L 224 68 L 236 68 L 236 53 L 246 53 L 246 74"
          className="motif-accent"
          strokeWidth="2"
        />
        <line x1="204" y1="72" x2="204" y2="78" className="motif-line" />
        <circle cx="246" cy="74" r="2.2" className="motif-node" />

        {/* Beveled RF Shield Can */}
        <polygon points="158,84 246,84 252,90 252,171 158,171" className="motif-core" />
        <polygon points="162,88 244,88 248,92 248,167 162,167" className="motif-detail" />

        {/* Espressif emblem & silkscreen */}
        <circle cx="205" cy="107" r="8.5" className="motif-detail" />
        <path d="M 199 111 A 6.5 6.5 0 0 1 211 104 M 202 113 A 4 4 0 0 1 209 107" className="motif-detail" />
        <circle cx="205" cy="108" r="2" className="motif-node" />
        <text x="205" y="130" textAnchor="middle" className="motif-label" fontSize="9.5">
          ESP32-S3
        </text>
        <text x="205" y="142" textAnchor="middle" className="motif-label" fontSize="6.4">
          WROOM-1 · N16R8
        </text>
        <text x="205" y="153" textAnchor="middle" className="motif-label" fontSize="5.2">
          2.4GHz · Wi-Fi / BLE 5
        </text>
        {[158, 170, 182, 194, 206, 218, 230, 242].map((px) => (
          <rect key={px} x={px} y="177" width="5" height="4" className="motif-detail" />
        ))}

        {/* AMS1117-3.3 Voltage Regulator */}
        <rect x="163" y="198" width="26" height="22" rx="1.5" className="motif-core" />
        <rect x="167" y="192" width="18" height="6" className="motif-detail" />
        <rect x="166" y="220" width="4" height="5" className="motif-detail" />
        <rect x="174" y="220" width="4" height="5" className="motif-detail" />
        <rect x="182" y="220" width="4" height="5" className="motif-detail" />
        <text x="176" y="212" textAnchor="middle" className="motif-label" fontSize="4.6">3.3V</text>

        {/* WS2812 RGB LED */}
        <rect x="197" y="200" width="16" height="16" rx="1.5" className="motif-core" />
        <circle cx="205" cy="208" r="5" className="motif-detail" />
        <circle cx="205" cy="208" r="2.8" className="motif-node" />
        <text x="205" y="224" textAnchor="middle" className="motif-label" fontSize="4.4">RGB</text>

        {/* 40MHz Crystal Oscillator */}
        <rect x="223" y="196" width="20" height="12" rx="4" className="motif-core" />
        <rect x="226" y="198.5" width="14" height="7" rx="2.5" className="motif-detail" />
        <text x="233" y="215" textAnchor="middle" className="motif-label" fontSize="4.2">40MHz</text>

        {/* CP2102N USB-UART Bridge */}
        <rect x="218" y="223" width="26" height="26" rx="1" className="motif-core" />
        <circle cx="222" cy="227" r="1.4" className="motif-node" />
        {[225, 230, 235, 240, 245].map((p) => (
          <g key={`qfn-${p}`}>
            <line x1="214" y1={p} x2="218" y2={p} className="motif-detail" />
            <line x1="244" y1={p} x2="248" y2={p} className="motif-detail" />
            <line x1={p - 3} y1="219" x2={p - 3} y2="223" className="motif-detail" />
            <line x1={p - 3} y1="249" x2={p - 3} y2="253" className="motif-detail" />
          </g>
        ))}
        <text x="231" y="238" textAnchor="middle" className="motif-label" fontSize="4.2">CP2102</text>

        {/* SMD decoupling caps & resistors */}
        {[
          [165, 236],
          [175, 236],
          [185, 236],
          [198, 236],
          [165, 246],
          [178, 246],
        ].map(([cx, cy]) => (
          <rect key={`smd-${cx}-${cy}`} x={cx} y={cy} width="7" height="4" rx="0.5" className="motif-detail" />
        ))}

        {/* Tactile SMD Switches: RST & BOOT */}
        {[
          { x: 162, y: 265, label: "RST" },
          { x: 222, y: 265, label: "BOOT" },
        ].map(({ x, y, label }) => (
          <g key={label}>
            <rect x={x} y={y} width="26" height="22" rx="2" className="motif-core" />
            <rect x={x + 4} y={y + 4} width="18" height="14" rx="1.5" className="motif-detail" />
            <circle cx={x + 13} cy={y + 11} r="4.5" className="motif-core" />
            <text x={x + 13} y={y + 32} textAnchor="middle" className="motif-label" fontSize="5.2">
              {label}
            </text>
          </g>
        ))}

        {/* Dual USB-C Receptacles */}
        {[
          { x: 158, label: "USB" },
          { x: 212, label: "UART" },
        ].map(({ x, label }) => (
          <g key={label}>
            <rect x={x} y="311" width="40" height="31" rx="4" className="motif-core" />
            <rect x={x + 6} y="330" width="28" height="8" rx="4" className="motif-line" />
            <line x1={x + 11} y1="334" x2={x + 29} y2="334" className="motif-detail" />
            <text x={x + 20} y="307" textAnchor="middle" className="motif-label" fontSize="5.2">
              {label}
            </text>
          </g>
        ))}

        {/* Internal PCB Copper Routes */}
        <path d="M 158 181 L 158 189 L 138 189 L 138 195" className="motif-detail" />
        <path d="M 196 181 L 196 200" className="motif-detail" />
        <path d="M 244 181 L 244 190 L 270 190" className="motif-detail" />
        <path d="M 231 249 L 231 311" className="motif-fine" />
        <path d="M 184 287 L 184 311" className="motif-detail" />

        {/* Left & Right 16-pin Header Strips */}
        {ESP_PIN_Y.map((py, idx) => (
          <g key={py}>
            {idx === 0 ? (
              <rect x="125" y={py - 4} width="9" height="8" rx="1" className="motif-core" />
            ) : (
              <circle cx="129.5" cy={py} r="4.2" className="motif-core" />
            )}
            <circle cx="129.5" cy={py} r="1.8" className="motif-detail" />
            <text x="137" y={py + 1.8} className="motif-label" fontSize="4.5">
              {ESP_LEFT_LABELS[idx]}
            </text>

            {idx === 0 ? (
              <rect x="276" y={py - 4} width="9" height="8" rx="1" className="motif-core" />
            ) : (
              <circle cx="280.5" cy={py} r="4.2" className="motif-core" />
            )}
            <circle cx="280.5" cy={py} r="1.8" className="motif-detail" />
            <text x="273" y={py + 1.8} textAnchor="end" className="motif-label" fontSize="4.5">
              {ESP_RIGHT_LABELS[idx]}
            </text>
          </g>
        ))}

        {/* External 45° Chamfered PCB Bus Traces (Left: Power / I2C / SPI) */}
        <g className="motif-line">
          <path d="M 125 102 L 74 102 L 54 82 L 16 82" />
          <path d="M 125 154 L 68 154 L 46 132 L 16 132" />
          <path d="M 125 258 L 82 258 L 62 238 L 16 238" />
          <path d="M 125 271 L 70 271 L 52 253 L 16 253" />
          <path d="M 125 297 L 64 297 L 42 319 L 16 319" className="motif-accent motif-bus-flow" strokeDasharray="6 8" />
        </g>
        <circle cx="54" cy="82" r="3" className="motif-node" />
        <circle cx="62" cy="238" r="3" className="motif-node" />
        <text x="16" y="77" className="motif-label" fontSize="5.8">3V3</text>
        <text x="16" y="127" className="motif-label" fontSize="5.8">SPI</text>
        <text x="16" y="233" className="motif-label" fontSize="5.8">I2C·SDA</text>
        <text x="16" y="248" className="motif-label" fontSize="5.8">I2C·SCL</text>

        {/* External 45° Chamfered PCB Bus Traces (Right: Animated UART / PWM / TELEM) */}
        <g className="motif-line">
          <path d="M 285 115 L 336 115 L 368 83 L 444 83" className="motif-accent motif-bus-flow" strokeDasharray="7 8" />
          <path d="M 285 128 L 348 128 L 378 98 L 444 98" className="motif-accent motif-bus-flow" strokeDasharray="7 8" />
          <path d="M 285 245 L 352 245 L 382 215 L 444 215" />
          <path d="M 285 258 L 362 258 L 392 228 L 444 228" />
          <path d="M 285 271 L 348 271 L 374 297 L 444 297" className="motif-accent motif-bus-flow" strokeDasharray="8 9" />
        </g>
        <circle cx="368" cy="83" r="3.4" className="motif-node" />
        <circle cx="378" cy="98" r="3" className="motif-core" />
        <circle cx="382" cy="215" r="3.4" className="motif-node" />
        <circle cx="392" cy="228" r="3.4" className="motif-node" />
        <circle cx="374" cy="297" r="3.4" className="motif-node" />
        <text x="442" y="78" textAnchor="end" className="motif-label" fontSize="6">UART TX/RX</text>
        <text x="442" y="210" textAnchor="end" className="motif-label" fontSize="6">PWM · ESC 1-4</text>
        <text x="442" y="292" textAnchor="end" className="motif-label" fontSize="6">TELEM BUS</text>
      </svg>
    );
  }

  if (kind === "quadcopter") {
    return (
      <svg className={frameClass} viewBox="0 0 480 380" aria-hidden="true" focusable="false">
        {/* Stationary Airspace HUD calibration reticles & wheelbase ticks */}
        <g className="motif-fine">
          <path d="M 34 48 V 32 H 50 M 446 48 V 32 H 430 M 34 332 V 348 H 50 M 446 332 V 348 H 430" />
          <path d="M 26 190 H 44 M 436 190 H 454 M 240 342 V 360" />
        </g>
        {/* Wheelbase dimension callout */}
        <g className="motif-detail">
          <line x1="118" y1="356" x2="362" y2="356" />
          <line x1="118" y1="351" x2="118" y2="361" />
          <line x1="362" y1="351" x2="362" y2="361" />
        </g>
        <text x="240" y="370" textAnchor="middle" className="motif-label" fontSize="5.4">
          WHEELBASE · 250mm
        </text>
        <text x="36" y="25" className="motif-label" fontSize="6.4">
          QUAD-X · 4S · H7 FC
        </text>
        <text x="444" y="25" textAnchor="end" className="motif-label" fontSize="5.4">
          FOV 78° · OSD
        </text>

        {/* Hovering & banking Quadcopter airframe */}
        <g className="motif-quad-airframe">
          {/* Forward optical / LiDAR FOV scan sector */}
          <path className="motif-scan" d="M 240 100 L 196 28 A 86 86 0 0 1 284 28 Z" />
          <g className="motif-accent">
            <path d="M 240 100 L 196 28 M 240 100 L 284 28" />
            <path className="motif-lidar-wave-1" d="M 213 56 A 52 52 0 0 1 267 56" />
            <path className="motif-lidar-wave-2" d="M 196 28 A 86 86 0 0 1 284 28" />
            <path d="M 240 90 V 14 M 235 21 L 240 13 L 245 21" />
          </g>

          {/* 4 tapered carbon-fiber X-frame truss booms */}
          <g className="motif-core">
            <path d="M 204 172 L 109 95 L 127 77 L 222 152 Z" />
            <path d="M 276 172 L 371 95 L 353 77 L 258 152 Z" />
            <path d="M 204 208 L 109 285 L 127 303 L 222 228 Z" />
            <path d="M 276 208 L 371 285 L 353 303 L 258 228 Z" />
          </g>
          {/* Truss bracing & carbon arm-root M3 standoff bolts */}
          <g className="motif-detail">
            <path d="M 198 158 L 176 149 L 182 132 L 154 126 L 160 110 L 134 104" />
            <path d="M 282 158 L 304 149 L 298 132 L 326 126 L 320 110 L 346 104" />
            <path d="M 198 222 L 176 231 L 182 248 L 154 254 L 160 270 L 134 276" />
            <path d="M 282 222 L 304 231 L 298 248 L 326 254 L 320 270 L 346 276" />
          </g>

          {/* Inline 35A BLHeli ESC boards + 3-phase motor wires on all 4 arms */}
          {[
            { tx: 168, ty: 126, rot: 39 },
            { tx: 312, ty: 126, rot: -39 },
            { tx: 168, ty: 254, rot: -39 },
            { tx: 312, ty: 254, rot: 39 },
          ].map(({ tx, ty, rot }) => (
            <g key={`esc-${tx}-${ty}`} transform={`translate(${tx} ${ty}) rotate(${rot})`}>
              <rect x="-14" y="-6.5" width="28" height="13" rx="1.8" className="motif-core" />
              {/* Heatspreader fins */}
              <line x1="-8" y1="-4.5" x2="-8" y2="4.5" className="motif-detail" />
              <line x1="-3" y1="-4.5" x2="-3" y2="4.5" className="motif-detail" />
              <line x1="2" y1="-4.5" x2="2" y2="4.5" className="motif-detail" />
              <line x1="7" y1="-4.5" x2="7" y2="4.5" className="motif-detail" />
              {/* 3-phase solder pads */}
              <circle cx="-11.5" cy="-3.5" r="1" className="motif-detail" />
              <circle cx="-11.5" cy="0" r="1" className="motif-detail" />
              <circle cx="-11.5" cy="3.5" r="1" className="motif-detail" />
              {/* 3-phase wire bundle out toward motor */}
              <path d="M 14 -3 H 32 M 14 0 H 32 M 14 3 H 32" className="motif-detail" />
            </g>
          ))}

          {/* Central octagonal carbon fuselage & flight-controller stack */}
          <path
            className="motif-core"
            d="M 218 122 H 262 L 282 152 V 228 L 262 258 H 218 L 198 228 V 152 Z"
          />
          <path
            className="motif-detail"
            d="M 224 132 H 256 L 271 156 V 224 L 256 248 H 224 L 209 224 V 156 Z"
          />

          {/* M3 hex standoff bolts at 4 arm roots + perimeter plate fasteners */}
          {[
            [208, 154],
            [272, 154],
            [208, 226],
            [272, 226],
            [222, 128],
            [258, 128],
            [222, 252],
            [258, 252],
          ].map(([bx, by]) => (
            <g key={`qb-${bx}-${by}`}>
              <circle cx={bx} cy={by} r="3" className="motif-core" />
              <circle cx={bx} cy={by} r="1.2" className="motif-detail" />
            </g>
          ))}

          {/* Side USB-C & JST-GH telemetry port recesses */}
          <rect x="194" y="182" width="5" height="16" rx="1.2" className="motif-core" />
          <rect x="281" y="176" width="5" height="12" rx="1" className="motif-core" />
          <rect x="281" y="194" width="5" height="10" rx="1" className="motif-core" />

          {/* Forward 2-axis stabilized gimbal camera, damper balls & multi-element lens */}
          <path className="motif-core" d="M 220 122 V 104 H 260 V 122" />
          {/* Vibration damper balls */}
          <circle cx="224" cy="117" r="2.6" className="motif-detail" />
          <circle cx="256" cy="117" r="2.6" className="motif-detail" />
          {/* Pitch/Roll micro-motor cans */}
          <rect x="216" y="99" width="7" height="10" rx="2" className="motif-core" />
          <rect x="257" y="99" width="7" height="10" rx="2" className="motif-core" />
          {/* Camera barrel & concentric lens rings */}
          <rect className="motif-core" x="227" y="93" width="26" height="17" rx="3.5" />
          <rect className="motif-core" x="233" y="87" width="14" height="6" rx="1.5" />
          <circle cx="230.5" cy="98" r="1.1" className="motif-node" />
          <circle cx="249.5" cy="98" r="1.1" className="motif-detail" />

          {/* 4S LiPo battery pack outline & Velcro strap buckle */}
          <rect x="218" y="138" width="44" height="18" rx="2.5" className="motif-core" />
          <rect x="234" y="136.5" width="12" height="21" rx="1.2" className="motif-detail" />
          <rect x="220" y="224" width="40" height="18" rx="2.5" className="motif-core" />
          <rect x="234" y="222.5" width="12" height="21" rx="1.2" className="motif-detail" />

          {/* Detailed STM32H7 Flight Controller PCB with QFP MCU & grommets */}
          <rect x="217" y="167" width="46" height="46" rx="4.5" className="motif-core" />
          <g className="motif-detail">
            {/* Vibration isolation corner grommets */}
            <circle cx="222" cy="172" r="2.2" />
            <circle cx="258" cy="172" r="2.2" />
            <circle cx="222" cy="208" r="2.2" />
            <circle cx="258" cy="208" r="2.2" />
            {/* PCB edge trace ticks */}
            <path d="M 227 167 V 172 M 234 167 V 172 M 246 167 V 172 M 253 167 V 172" />
            <path d="M 227 213 V 208 M 234 213 V 208 M 246 213 V 208 M 253 213 V 208" />
          </g>
          {/* GPS / Compass Dome + ceramic patch square + North indicator */}
          <circle className="motif-core" cx="240" cy="190" r="15.5" />
          <rect x="232" y="182" width="16" height="16" rx="1.5" className="motif-detail" />
          <path className="motif-detail" d="M 240 176 L 238 180 H 242 Z" />
          <circle className="motif-node" cx="240" cy="190" r="4.2" />

          {/* Rear XT60 power connector + battery leads */}
          <polygon points="231,246 249,246 249,257 245,260 235,260 231,257" className="motif-core" />
          <circle cx="236.5" cy="252.5" r="2" className="motif-detail" />
          <circle cx="243.5" cy="252.5" r="2" className="motif-detail" />
          <path className="motif-detail" d="M 236 260 Q 235 268 228 272 M 244 260 Q 245 268 252 272" />

          {/* Rear U.FL / SMA dual-diversity V-antenna bulkheads */}
          <rect x="223" y="258" width="6" height="5" rx="1" className="motif-core" />
          <rect x="251" y="258" width="6" height="5" rx="1" className="motif-core" />
          <path className="motif-line" d="M 226 263 L 210 292 M 254 263 L 270 292" />
          <circle className="motif-core" cx="209" cy="294" r="3.4" />
          <circle className="motif-core" cx="271" cy="294" r="3.4" />

          {/* Motor callout labels */}
          <text x="64" y="86" className="motif-label" fontSize="5">M1 CW</text>
          <text x="416" y="86" textAnchor="end" className="motif-label" fontSize="5">M2 CCW</text>
          <text x="64" y="298" className="motif-label" fontSize="5">M3 CCW</text>
          <text x="416" y="298" textAnchor="end" className="motif-label" fontSize="5">M4 CW</text>

          {/* 4 brushless motor & twin-blade airfoil propeller assemblies */}
          <QuadRotor cx={118} cy={86} angle={-32} primaryNode />
          <QuadRotor cx={362} cy={86} angle={36} primaryNode ccw />
          <QuadRotor cx={118} cy={294} angle={50} ccw />
          <QuadRotor cx={362} cy={294} angle={-44} />
        </g>
      </svg>
    );
  }

  if (kind === "vtol-drone") {
    return (
      <svg className={frameClass} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
        {/* Stationary Airspace HUD calibration reticles */}
        <g className="motif-fine">
          <path d="M 30 46 V 30 H 46 M 450 46 V 30 H 434 M 30 314 V 330 H 46 M 450 314 V 330 H 434" />
          <path d="M 24 180 H 40 M 440 180 H 456" />
        </g>

        {/* Hovering / banking Fixed-Wing QuadPlane VTOL UAV (planform rotated -16° into cruise climb) */}
        <g className="motif-vtol-airframe">
          <g transform="translate(240 180) rotate(-16)">
            {/* Forward EO/IR & LiDAR FOV Scan Cone ahead of pitot nose */}
            <path className="motif-scan" d="M 0 -116 L -40 -174 A 74 74 0 0 1 40 -174 Z" />
            <g className="motif-accent">
              <path d="M 0 -116 L -40 -174 M 0 -116 L 40 -174" />
              <path className="motif-lidar-wave-1" d="M -23 -150 A 42 42 0 0 1 23 -150" />
              <path className="motif-lidar-wave-2" d="M -36 -169 A 66 66 0 0 1 36 -169" />
            </g>

            {/* Swept high-aspect main wings with internal ribs, aileron hinge lines & upturned winglets */}
            <path
              className="motif-core"
              d="M -20 -36 L -184 8 L -188 30 L -162 28 L -18 14 Z"
            />
            <path
              className="motif-core"
              d="M 20 -36 L 184 8 L 188 30 L 162 28 L 18 14 Z"
            />
            {/* Winglet end-plates */}
            <path className="motif-core" d="M -184 8 L -198 -2 L -200 24 L -188 30 Z" />
            <path className="motif-core" d="M 184 8 L 198 -2 L 200 24 L 188 30 Z" />
            {/* Internal airfoil ribs & aileron hinge lines */}
            <g className="motif-detail">
              <path d="M -28 -22 L -178 22 M 28 -22 L 178 22" strokeDasharray="4 3" />
              <path d="M -52 -24 L -50 16 M -114 -8 L -112 22 M -154 2 L -152 26" />
              <path d="M 52 -24 L 50 16 M 114 -8 L 112 22 M 154 2 L 152 26" />
            </g>

            {/* Twin parallel carbon tail booms */}
            <rect className="motif-core" x="-79" y="-92" width="12" height="202" rx="3" />
            <rect className="motif-core" x="67" y="-92" width="12" height="202" rx="3" />
            <path className="motif-detail" d="M -73 -82 V 100 M 73 -82 V 100" />

            {/* H-Tail Horizontal Stabilizer & Elevator hinge line */}
            <path
              className="motif-core"
              d="M -82 94 H 82 L 88 122 H -88 Z"
            />
            <line x1="-84" y1="110" x2="84" y2="110" className="motif-detail" strokeDasharray="4 3" />
            {/* Vertical fin end-caps */}
            <rect className="motif-core" x="-88" y="88" width="10" height="40" rx="2" />
            <rect className="motif-core" x="78" y="88" width="10" height="40" rx="2" />

            {/* Rear Pusher Motor Pod & Cruise Slipstream */}
            <path className="motif-core" d="M -11 66 H 11 L 8 82 H -8 Z" />
            <line x1="-26" y1="84" x2="26" y2="84" className="motif-line" strokeWidth="2.4" />
            <path
              className="motif-accent motif-downwash-stream"
              strokeDasharray="6 8"
              d="M -18 92 V 134 M 0 92 V 144 M 18 92 V 134"
            />
            <circle className="motif-node" cx="0" cy="84" r="3.4" />

            {/* Streamlined Blended Central Fuselage */}
            <path
              className="motif-core"
              d="M 0 -106 C 19 -96 27 -56 26 -6 C 25 32 19 56 12 66 H -12 C -19 56 -25 32 -26 -6 C -27 -56 -19 -96 0 -106 Z"
            />
            {/* Avionics canopy hatch & station rings */}
            <path
              className="motif-detail"
              d="M 0 -86 C 12 -78 16 -50 15 -14 C 14 14 9 34 0 38 C -9 34 -14 14 -15 -14 C -16 -50 -12 -78 0 -86 Z"
            />
            <circle className="motif-core" cx="0" cy="-32" r="9" />
            <circle className="motif-node" cx="0" cy="-32" r="3.6" />
            {/* Pitot Tube Airspeed Probe */}
            <line x1="0" y1="-106" x2="0" y2="-130" className="motif-line" />
            <circle className="motif-node" cx="0" cy="-130" r="2.6" />

            {/* 4 Fast-Spinning QuadPlane VTOL Lift Rotors on Twin Booms */}
            <QuadRotor cx={-73} cy={-74} angle={-28} scale={0.6} primaryNode />
            <QuadRotor cx={73} cy={-74} angle={34} scale={0.6} primaryNode ccw />
            <QuadRotor cx={-73} cy={62} angle={46} scale={0.6} ccw />
            <QuadRotor cx={73} cy={62} angle={-40} scale={0.6} />
          </g>
        </g>

        <text x="28" y="346" className="motif-label" fontSize="6.4">eVTOL · QUADPLANE UAV</text>
      </svg>
    );
  }

  if (kind === "hexacopter-uav") {
    return (
      <svg className={frameClass} viewBox="0 0 500 340" aria-hidden="true" focusable="false">
        {/* Blueprint callouts */}
        <text x="18" y="28" className="motif-label" fontSize="6.6">HEXA-6 · 6S · RTK</text>
        <text x="18" y="40" className="motif-label" fontSize="5.2">3-AXIS EO/LiDAR</text>
        <text x="482" y="318" textAnchor="end" className="motif-label" fontSize="5.2">
          DOWNWASH · AGL
        </text>

        <g transform="rotate(-5 250 170)">
          {/* Stationary ground LiDAR target & expanding aerodynamic downwash vortex rings */}
          <g transform="translate(250 296)">
            <ellipse className="motif-accent motif-downwash-ring-1" cx="0" cy="0" rx="44" ry="11" />
            <ellipse className="motif-accent motif-downwash-ring-2" cx="0" cy="0" rx="68" ry="17" />
            <ellipse className="motif-accent" cx="0" cy="0" rx="56" ry="14" />
            <ellipse className="motif-fine" cx="0" cy="0" rx="26" ry="6.5" />
            {/* Ground crosshair ticks */}
            <path className="motif-detail" d="M -76 0 H -60 M 60 0 H 76 M 0 -22 V -15 M 0 15 V 22" />
            <circle className="motif-node" cx="0" cy="0" r="3.8" />
          </g>

          {/* In-place hovering & banking Hexacopter UAV airframe */}
          <g className="motif-hex-airframe">
            {/* Downward LiDAR ground-mapping cone & vertical thrust streamlines */}
            <path className="motif-scan" d="M 250 202 L 194 296 A 56 14 0 0 0 306 296 Z" />
            <g className="motif-accent">
              <path d="M 250 202 L 194 296 M 250 202 L 306 296" />
              <path
                className="motif-downwash-stream"
                strokeDasharray="6 8"
                d="M 152 220 L 138 274 M 348 220 L 362 274 M 250 208 V 292"
              />
            </g>

            {/* Retractable carbon T-skid landing gear with upper actuator cylinders & ribbed caps */}
            <g className="motif-line">
              <path d="M 218 168 L 196 210 L 182 256" />
              <path d="M 142 246 L 222 268" />
              <path d="M 282 168 L 304 210 L 318 256" />
              <path d="M 278 268 L 358 246" />
            </g>
            {/* Retract actuator cylinders & T-joint gussets */}
            <rect x="208" y="170" width="8" height="15" rx="1.5" transform="rotate(24 212 178)" className="motif-core" />
            <rect x="284" y="170" width="8" height="15" rx="1.5" transform="rotate(-24 288 178)" className="motif-core" />
            <circle cx="182" cy="256" r="3.6" className="motif-core" />
            <circle cx="318" cy="256" r="3.6" className="motif-core" />
            {/* Diagonal cross-braces */}
            <path className="motif-detail" d="M 196 210 L 234 174 M 304 210 L 266 174" />
            {/* Ribbed rubber skid end-caps */}
            <rect x="135" y="242" width="11" height="6" rx="2" transform="rotate(15 140 245)" className="motif-core" />
            <rect x="354" y="242" width="11" height="6" rx="2" transform="rotate(-15 360 245)" className="motif-core" />

            {/* Underslung 3-axis stabilized EO/LiDAR gimbal turret */}
            {/* 4-ball vibration-isolation plate */}
            <ellipse className="motif-detail" cx="250" cy="172" rx="24" ry="7" />
            {[232, 244, 256, 268].map((vx) => (
              <circle key={`vb-${vx}`} cx={vx} cy="175" r="1.8" className="motif-detail" />
            ))}
            {/* Yaw/Roll/Pitch servo housings & flex cable loop */}
            <path className="motif-line" d="M 230 175 V 192 C 230 207 270 207 270 192 V 175" />
            <rect x="225" y="188" width="7" height="9" rx="1.5" className="motif-core" />
            <rect x="268" y="188" width="7" height="9" rx="1.5" className="motif-core" />
            <path className="motif-detail" d="M 232 184 Q 222 192 232 200" />
            {/* Gimbal sphere, multi-ring telephoto optical lens & secondary IR/LiDAR window */}
            <circle className="motif-core" cx="250" cy="193" r="14.5" />
            <ellipse className="motif-accent" cx="254" cy="194" rx="5.5" ry="6.5" />
            <ellipse className="motif-detail" cx="254" cy="194" rx="3" ry="3.6" />
            <rect x="239" y="191" width="5.5" height="6.5" rx="1" className="motif-detail" />
            <circle className="motif-node" cx="255" cy="194" r="1.3" />

            {/* Rear & side hexacopter rotor booms */}
            <HexRotor cx={158} cy={96} armX={224} armY={138} bladeFlip={1} />
            <HexRotor cx={342} cy={96} armX={276} armY={138} bladeFlip={-1} />
            <HexRotor cx={82} cy={150} armX={204} armY={150} bladeFlip={-1} primaryNode />
            <HexRotor cx={418} cy={150} armX={296} armY={150} bladeFlip={1} primaryNode />

            {/* Central hexagonal sandwich avionics deck with visible PDB edge & 6 knurled standoffs */}
            <path className="motif-core" d="M 206 160 L 228 148 H 272 L 294 160 L 272 172 H 228 Z" />
            {/* Middle PDB edge layer */}
            <path className="motif-detail" d="M 204 153 L 227 140 H 273 L 296 153" strokeDasharray="3 2" />
            <path className="motif-core" d="M 202 146 L 226 132 H 274 L 298 146 L 274 160 H 226 Z" />
            {/* 6 knurled aluminum standoffs */}
            {[
              [205, 148],
              [226, 160],
              [274, 160],
              [295, 148],
              [228, 136],
              [272, 136],
            ].map(([sx, sy]) => (
              <line key={`hs-${sx}-${sy}`} x1={sx} y1={sy} x2={sx} y2={sy + 12} className="motif-line" strokeWidth="1.9" />
            ))}
            {/* Dual 6S LiPo packs with strap buckles & XT90 plugs */}
            <rect x="218" y="136" width="24" height="12" rx="2" className="motif-core" />
            <rect x="258" y="136" width="24" height="12" rx="2" className="motif-core" />
            <line x1="230" y1="135" x2="230" y2="149" className="motif-detail" strokeWidth="2" />
            <line x1="270" y1="135" x2="270" y2="149" className="motif-detail" strokeWidth="2" />
            <circle cx="244" cy="144" r="1.4" className="motif-detail" />
            <circle cx="256" cy="144" r="1.4" className="motif-detail" />
            {/* Barometer vent slots & central canopy ring */}
            <ellipse className="motif-detail" cx="250" cy="145" rx="23" ry="9" />
            <path className="motif-detail" d="M 244 152 H 256 M 246 155 H 254" />

            {/* Folding RTK / GNSS mast with hinged bracket & subtle RF lock arcs */}
            <rect x="245" y="133" width="10" height="8" rx="1.5" className="motif-core" />
            <path className="motif-line" d="M 250 133 V 100" />
            <path className="motif-detail" d="M 247 118 H 253" />
            <ellipse className="motif-core" cx="250" cy="98" rx="14.5" ry="5.5" />
            <ellipse className="motif-detail" cx="250" cy="95" rx="10" ry="3.4" />
            <g className="motif-accent">
              <path className="motif-lidar-wave-1" d="M 234 86 A 19 8 0 0 1 266 86" />
              <path className="motif-lidar-wave-2" d="M 224 78 A 29 12 0 0 1 276 78" />
            </g>
            <circle className="motif-node" cx="250" cy="97" r="3.4" />

            {/* Foreground hexacopter rotor booms */}
            <HexRotor cx={156} cy={208} armX={224} armY={162} bladeFlip={1} />
            <HexRotor cx={344} cy={208} armX={276} armY={162} bladeFlip={-1} />
          </g>
        </g>
      </svg>
    );
  }

  if (kind === "rover") {
    return (
      <svg className={frameClass} viewBox="0 0 500 320" aria-hidden="true" focusable="false">
        {/* Blueprint callouts */}
        <text x="18" y="24" className="motif-label" fontSize="6.4">DELTA 6×6 · ROCKER-BOGIE</text>
        <text x="18" y="36" className="motif-label" fontSize="5">STEREO + 2D LiDAR</text>

        {/* Multi-grade off-road terrain datum (stationary) */}
        <path className="motif-line" d="M 18 282 H 170 L 216 268 H 282 L 322 282 H 348 L 408 266 H 482" />
        <path className="motif-fine" d="M 54 282 L 46 292 M 112 282 L 104 292 M 246 268 L 238 278 M 442 266 L 434 276" />

        {/* Ground clearance dimension ticks (stationary) */}
        <g className="motif-detail">
          <line x1="296" y1="160" x2="296" y2="274" />
          <line x1="291" y1="160" x2="301" y2="160" />
          <line x1="291" y1="274" x2="301" y2="274" />
        </g>
        <text x="303" y="216" className="motif-label" fontSize="4.6">CLRN 145mm</text>

        {/* Entire Rover Vehicle driving along terrain with synchronized rolling wheels */}
        <g className="motif-rover-vehicle">
          {/* Subtle offset far-side wheel arcs for unmistakable 6x6 silhouette */}
          {[
            [100, 232],
            [234, 218],
            [374, 218],
          ].map(([wx, wy]) => (
            <circle key={`fw-${wx}`} cx={wx} cy={wy} r="32" className="motif-fine" />
          ))}

          {/* RF whip emission waves */}
          <g className="motif-accent">
            <path className="motif-lidar-wave-1" d="M 122 52 A 16 16 0 0 1 124 32" />
            <path className="motif-lidar-wave-2" d="M 111 58 A 27 27 0 0 1 115 26" />
          </g>

          {/* Top differential crossbar mount */}
          <rect x="206" y="102" width="16" height="12" rx="2" className="motif-core" />
          <line x1="194" y1="106" x2="234" y2="106" className="motif-detail" strokeWidth="2.2" />

          {/* Rear deck E-STOP mushroom switch */}
          <rect x="166" y="104" width="12" height="10" rx="1.5" className="motif-core" />
          <path d="M 162 104 Q 172 95 182 104 Z" className="motif-core" />
          <circle cx="172" cy="100" r="2.2" className="motif-node" />
          <text x="172" y="92" textAnchor="middle" className="motif-label" fontSize="4.4">E-STOP</text>

          {/* Armored rover electronics hull */}
          <path className="motif-core" d="M 134 130 L 152 114 H 328 L 354 130 L 346 158 H 140 Z" />
          {/* Front ultrasonic bumper sensor pod & tow shackle */}
          <rect x="348" y="136" width="10" height="14" rx="2" className="motif-core" />
          <circle cx="354" cy="143" r="2.4" className="motif-detail" />
          <path d="M 136 146 H 124 A 5 5 0 0 0 124 156 H 138" className="motif-line" />

          <g className="motif-detail">
            <path d="M 160 114 V 106 H 298 V 114" />
            {/* Battery bay latch, recessed heatsink fins & service doors */}
            <rect x="162" y="123" width="38" height="24" rx="2.5" />
            <line x1="168" y1="128" x2="168" y2="142" />
            <line x1="174" y1="128" x2="174" y2="142" />
            <line x1="180" y1="128" x2="180" y2="142" />
            <line x1="186" y1="128" x2="186" y2="142" />
            <line x1="192" y1="128" x2="192" y2="142" />
            <rect x="206" y="123" width="42" height="24" rx="2.5" />
            <rect x="254" y="123" width="42" height="24" rx="2.5" />
            {/* Charge port & battery latch */}
            <circle cx="290" cy="135" r="3" />
            <rect x="213" y="128" width="14" height="5" rx="1" />
            {/* Perimeter M4 panel screws */}
            {[148, 200, 250, 304, 336].map((px) => (
              <circle key={`ps-${px}`} cx={px} cy="118" r="1.2" />
            ))}
            {[148, 200, 250, 304, 338].map((px) => (
              <circle key={`psb-${px}`} cx={px} cy="153" r="1.2" />
            ))}
          </g>

          {/* Rear RF telemetry whip mast with knurled SMA & spring base */}
          <rect className="motif-core" x="142" y="100" width="12" height="14" rx="1.5" />
          <path className="motif-detail" d="M 142 104 H 154 M 142 108 H 154 M 144 96 L 152 93 M 144 91 L 152 88" />
          <path className="motif-line" d="M 148 99 L 136 42" />
          <circle className="motif-node" cx="136" cy="42" r="3.8" />

          {/* Front perception mast & pan-tilt servo neck */}
          <path className="motif-core" d="M 318 114 L 332 68 H 342 L 328 114 Z" />
          <rect x="326" y="64" width="22" height="9" rx="2" className="motif-core" />

          {/* Articulating stereo camera + ribbed 2D/3D LiDAR head pivoting at (336, 68) */}
          <g transform="translate(336 68)">
            <g className="motif-rover-head">
              {/* Forward stereo-vision / terrain-LiDAR scan cone */}
              <path className="motif-scan" d="M 18 -10 L 144 80 L 122 184 Z" />
              <g className="motif-accent">
                <path d="M 18 -10 L 144 80 M 18 -10 L 122 184" />
                <path className="motif-lidar-wave-1" d="M 102 50 A 108 108 0 0 1 86 124" />
              </g>
              {/* Stereo depth camera bar */}
              <rect className="motif-core" x="-20" y="-21" width="44" height="18" rx="4" />
              <circle className="motif-accent" cx="-8" cy="-12" r="4.2" />
              <circle className="motif-detail" cx="-8" cy="-12" r="1.8" />
              <circle className="motif-accent" cx="12" cy="-12" r="4.2" />
              <circle className="motif-detail" cx="12" cy="-12" r="1.8" />
              {/* Center IR emitter */}
              <circle className="motif-node" cx="2" cy="-12" r="1.6" />
              {/* Ribbed top 2D/3D LiDAR dome */}
              <rect x="-11" y="-35" width="26" height="14" rx="3" className="motif-core" />
              <path className="motif-detail" d="M -11 -30 H 15 M -11 -26 H 15 M -4 -35 V -21 M 8 -35 V -21" />
              <circle className="motif-node" cx="2" cy="-32.5" r="1.8" />
            </g>
          </g>

          {/* 3 rugged cleated off-road wheels */}
          <RoverWheel cx={114} cy={244} />
          <RoverWheel cx={248} cy={230} />
          <RoverWheel cx={388} cy={230} primaryNode />

          {/* Authentic 6-wheel rocker-bogie differential suspension linkage + CNC weight-relief slots */}
          <path className="motif-core" d="M 212 138 L 331 146 L 393 226 L 383 234 L 325 158 L 212 150 Z" />
          <path className="motif-core" d="M 207 139 L 217 149 L 179 189 L 169 179 Z" />
          <path className="motif-core" d="M 110 239 L 173 177 L 252 225 L 245 235 L 174 191 L 118 249 Z" />

          {/* CNC lightening slots & braided motor cables clipped along rocker/bogie arms */}
          <g className="motif-detail">
            <line x1="234" y1="145" x2="274" y2="148" strokeWidth="3.2" opacity="0.4" />
            <line x1="292" y1="149" x2="316" y2="151" strokeWidth="3.2" opacity="0.4" />
            <line x1="340" y1="169" x2="366" y2="202" strokeWidth="2.8" opacity="0.4" />
            <path d="M 212 152 L 323 160 L 380 231" strokeDasharray="4 3" />
            <path d="M 174 192 L 122 243 M 174 192 L 241 232" strokeDasharray="4 3" />
          </g>

          {/* Differential & bogie pivot bearings with clevis bolt heads */}
          <circle className="motif-core" cx="328" cy="152" r="8" />
          <circle className="motif-detail" cx="328" cy="152" r="3.4" />
          <circle className="motif-core" cx="212" cy="144" r="13.5" />
          <circle className="motif-detail" cx="212" cy="144" r="8.2" />
          <circle className="motif-node" cx="212" cy="144" r="4.2" />
          <circle className="motif-core" cx="174" cy="184" r="10.5" />
          <circle className="motif-detail" cx="174" cy="184" r="6" />
          <circle className="motif-node" cx="174" cy="184" r="3.6" />
        </g>
      </svg>
    );
  }

  if (kind === "robot-arm") {
    const bolts8 = Array.from({ length: 8 }, (_, i) => (i * 360) / 8);
    return (
      <svg className={frameClass} viewBox="0 0 460 360" aria-hidden="true" focusable="false">
        {/* Blueprint callouts */}
        <text x="26" y="30" className="motif-label" fontSize="6.4">6-DOF COBOT · J1–J6</text>
        <text x="26" y="42" className="motif-label" fontSize="5">CAN-FD · 1kHz</text>

        {/* Ground datum & mounting hatch */}
        <path className="motif-line" d="M 28 334 H 416" />
        <path
          className="motif-fine"
          d="M 56 334 L 48 345 M 82 334 L 74 345 M 108 334 L 100 345 M 134 334 L 126 345 M 160 334 L 152 345 M 186 334 L 178 345 M 212 334 L 204 345"
        />

        {/* Kinematic angle & tool-trajectory arcs */}
        <path className="motif-fine motif-rotor-ring" d="M 368 78 A 118 118 0 0 1 424 174" />
        <g className="motif-accent">
          <path d="M 166 252 A 40 40 0 0 0 149 219" />
          <path d="M 236 88 A 40 40 0 0 1 256 132" />
        </g>
        <text x="169" y="232" className="motif-label" fontSize="5.8">θ1</text>
        <text x="257" y="103" className="motif-label" fontSize="5.8">θ2</text>

        <g transform="translate(424 174)">
          <g className="motif-accent motif-reticle-pulse">
            <circle cx="0" cy="0" r="13" />
            <path d="M -20 0 H -11 M 11 0 H 20 M 0 -20 V -11 M 0 11 V 20" />
          </g>
        </g>

        {/* Bolted pedestal base & 4 hex anchor bolts with washers */}
        <rect className="motif-core" x="72" y="316" width="108" height="18" rx="3" />
        {[82, 102, 150, 170].map((ax) => (
          <g key={`ab-${ax}`}>
            <rect x={ax - 4} y="312" width="8" height="4" rx="0.8" className="motif-core" />
            <line x1={ax - 5.5} y1="316" x2={ax + 5.5} y2="316" className="motif-line" strokeWidth="1.8" />
          </g>
        ))}

        {/* Rear M12 power + CAN-FD bulkhead connectors */}
        <rect x="74" y="286" width="10" height="8" rx="1.2" className="motif-core" />
        <rect x="74" y="297" width="10" height="7" rx="1.2" className="motif-core" />
        <circle cx="71" cy="290" r="1.4" className="motif-detail" />
        <circle cx="71" cy="300.5" r="1.4" className="motif-detail" />

        {/* J1 rotating waist turret & slewing bearing collar with radial bolt ticks */}
        <rect className="motif-core" x="84" y="304" width="84" height="12" rx="2" />
        <path className="motif-core" d="M 90 304 L 96 252 H 156 L 162 304 Z" />
        <path className="motif-detail" d="M 93 282 H 159 M 95 292 H 157 M 84 316 V 334 M 168 316 V 334" />
        {[94, 106, 118, 130, 142, 154].map((rx) => (
          <line key={`jb-${rx}`} x1={rx} y1="305" x2={rx} y2="311" className="motif-detail" />
        ))}
        {/* Base status LED */}
        <circle cx="146" cy="272" r="2.2" className="motif-node" />

        {/* Coordinating Shoulder Assembly (pivots cleanly at J2 = 126, 252) */}
        <g className="motif-arm-shoulder">
          {/* Shoulder-integrated rotary harmonic-drive torque housing & rear servo cap */}
          <path className="motif-core" d="M 98 258 L 80 242 L 94 224 L 114 238 Z" />
          <path className="motif-detail" d="M 86 242 L 103 254 M 91 235 L 108 247 M 96 229 L 111 240" />

          {/* Flexible corrugated dress-pack cable loop + P-clips anchored to upper boom */}
          <path className="motif-detail" d="M 104 234 C 76 206 112 162 152 146 C 174 137 192 124 202 114" strokeWidth="1.6" />
          <path className="motif-detail" d="M 104 234 C 76 206 112 162 152 146 C 174 137 192 124 202 114" strokeDasharray="2 4" strokeWidth="3.2" opacity="0.4" />
          <rect x="116" y="176" width="6" height="8" rx="1" transform="rotate(-38 119 180)" className="motif-core" />
          <rect x="150" y="148" width="6" height="8" rx="1" transform="rotate(-48 153 152)" className="motif-core" />

          {/* Upper arm structural cast boom (J2 -> J3) with weight-relief pockets & internal ribs */}
          <path className="motif-core" d="M 106 239 L 201 111 L 235 136 L 146 266 Z" />
          <path className="motif-detail" d="M 132 233 L 198 142 L 212 152 L 146 243 Z" />
          <path className="motif-detail" d="M 152 204 L 166 214 M 176 172 L 190 182" />

          {/* J2 shoulder harmonic-drive drum + 8-bolt reducer ring */}
          <circle className="motif-core" cx="126" cy="252" r="26" />
          <circle className="motif-detail" cx="126" cy="252" r="17.5" />
          {bolts8.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={`j2b-${deg}`}
                cx={126 + Math.cos(rad) * 21.6}
                cy={252 + Math.sin(rad) * 21.6}
                r="1.4"
                className="motif-detail"
              />
            );
          })}
          <path className="motif-detail" d="M 114 252 H 138 M 126 240 V 264" />
          <circle className="motif-node" cx="126" cy="252" r="4.8" />

          {/* Articulated forearm & gripper assembly pivoting around J3 (218, 124) */}
          <g className="motif-arm-forearm">
            {/* Finned rear J3 servo counterweight housing */}
            <path className="motif-core" d="M 202 112 L 172 90 L 188 68 L 218 92 Z" />
            <path className="motif-detail" d="M 179 84 L 204 102 M 184 78 L 209 96 M 189 72 L 214 90" />

            {/* Tapered forearm tube + J4 roll seam collar with degree ticks */}
            <path className="motif-core" d="M 222 106 L 348 142 L 342 168 L 214 142 Z" />
            <path className="motif-line" d="M 295 127 L 289 157" strokeWidth="2.1" />
            <path className="motif-detail" d="M 301 129 L 295 159 M 292 136 L 298 138 M 290 144 L 296 146 M 288 152 L 294 154" />
            <path className="motif-detail" d="M 244 128 L 278 138" strokeDasharray="3 2" />

            {/* J3 elbow harmonic-drive drum + 8-bolt ring */}
            <circle className="motif-core" cx="218" cy="124" r="21.5" />
            <circle className="motif-detail" cx="218" cy="124" r="13" />
            {bolts8.map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={`j3b-${deg}`}
                  cx={218 + Math.cos(rad) * 17.4}
                  cy={124 + Math.sin(rad) * 17.4}
                  r="1.2"
                  className="motif-detail"
                />
              );
            })}
            <circle className="motif-node" cx="218" cy="124" r="4.4" />

            {/* J5 wrist pitch bolt ring */}
            <circle className="motif-core" cx="346" cy="156" r="14.5" />
            <circle className="motif-detail" cx="346" cy="156" r="9" />
            <circle className="motif-detail" cx="346" cy="156" r="4.2" />

            {/* J6 ISO-9409 tool flange + Force-Torque (F/T) sensor ring */}
            <path className="motif-core" d="M 358 146 L 372 150 L 366 174 L 352 170 Z" />
            <path className="motif-core" d="M 372 150 L 382 153 L 376 177 L 366 174 Z" />
            <text x="366" y="142" textAnchor="middle" className="motif-label" fontSize="4.2">F/T · ISO</text>

            {/* Eye-in-hand camera pod */}
            <rect x="372" y="138" width="10" height="8" rx="1.5" transform="rotate(16 377 142)" className="motif-core" />
            <circle cx="381" cy="143" r="1.4" className="motif-node" />

            {/* Precision parallel-jaw gripper with articulating jaws */}
            <rect x="380" y="158" width="9" height="16" rx="1.5" transform="rotate(16 384 166)" className="motif-detail" />
            <g className="motif-gripper-jaw-top">
              <path className="motif-core" d="M 382 156 L 408 148 L 426 160 L 423 166 L 406 158 L 381 163 Z" />
              <circle cx="406" cy="153" r="1.5" className="motif-detail" />
              <path className="motif-accent" d="M 407 159 L 422 166" strokeWidth="1.6" />
            </g>
            <g className="motif-gripper-jaw-bot">
              <path className="motif-core" d="M 377 175 L 399 194 L 420 190 L 419 183 L 401 185 L 379 169 Z" />
              <circle cx="400" cy="189" r="1.5" className="motif-detail" />
              <path className="motif-accent" d="M 402 184 L 418 182" strokeWidth="1.6" />
            </g>
            <circle className="motif-node" cx="424" cy="174" r="4" />
          </g>
        </g>
      </svg>
    );
  }

  if (kind === "quadruped-robot") {
    const bolts8 = Array.from({ length: 8 }, (_, i) => (i * 360) / 8);
    return (
      <svg className={frameClass} viewBox="0 0 480 340" aria-hidden="true" focusable="false">
        {/* Blueprint callouts */}
        <text x="24" y="28" className="motif-label" fontSize="6.4">QUADRUPED · 12-DOF QDD</text>
        <text x="24" y="40" className="motif-label" fontSize="5">3D LiDAR · SLAM · TROT 2.4Hz</text>

        <path className="motif-line" d="M 26 306 H 454" />
        <path
          className="motif-fine"
          d="M 60 306 V 313 M 120 306 V 313 M 180 306 V 313 M 240 306 V 313 M 300 306 V 313 M 360 306 V 313 M 420 306 V 313"
        />
        {/* Stride tick label */}
        <text x="152" y="325" textAnchor="middle" className="motif-label" fontSize="4.6">Δx STRIDE</text>
        <text x="316" y="325" textAnchor="middle" className="motif-label" fontSize="4.6">Δx STRIDE</text>

        <path
          className="motif-accent motif-gait-arc"
          strokeDasharray="6 6"
          d="M 118 302 Q 152 262 188 302 M 280 302 Q 316 262 352 302"
        />

        <g className="motif-dog-patrol">
          <g className="motif-dog-chassis">
          {/* Far-side rear leg (Phase A) */}
          <g transform="translate(184 148)">
            <g className="motif-dog-leg-a">
              <path className="motif-detail" d="M -5 -2 L -31 74 L -21 78 L 7 2 Z" />
              <circle className="motif-detail" cx="-26" cy="76" r="7.5" />
              <g transform="translate(-26 76)">
                <g className="motif-dog-knee-a">
                  <path className="motif-detail" d="M -3 4 L 26 72 L 33 69 L 5 1 Z" />
                  <circle className="motif-detail" cx="30" cy="72" r="6.5" />
                </g>
              </g>
            </g>
          </g>

          {/* Far-side front leg (Phase B) */}
          <g transform="translate(336 148)">
            <g className="motif-dog-leg-b">
              <path className="motif-detail" d="M -5 -2 L -30 74 L -20 78 L 7 2 Z" />
              <circle className="motif-detail" cx="-25" cy="76" r="7.5" />
              <g transform="translate(-25 76)">
                <g className="motif-dog-knee-b">
                  <path className="motif-detail" d="M -3 4 L 30 72 L 37 69 L 5 1 Z" />
                  <circle className="motif-detail" cx="34" cy="72" r="6.5" />
                </g>
              </g>
            </g>
          </g>

          {/* Rear grab handle & tail actuator */}
          <path className="motif-line" d="M 134 118 L 142 104 H 170 L 178 116" />
          <g transform="translate(126 142)">
            <g className="motif-dog-tail">
              <path className="motif-line" d="M 0 -4 L -21 -13 L -25 -5 L 0 6" />
              <circle className="motif-detail" cx="-23" cy="-9" r="2.8" />
            </g>
          </g>

          {/* Ribbed Ouster/Livox-style 3D LiDAR turret on damped riser with braided pigtail */}
          <rect x="270" y="112" width="46" height="6" rx="1.5" className="motif-core" />
          <path className="motif-core" d="M 272 112 L 277 91 H 309 L 314 112 Z" />
          <rect className="motif-accent" x="277" y="96" width="32" height="7" rx="1" />
          <path className="motif-detail" d="M 284 96 V 103 M 293 96 V 103 M 302 96 V 103 M 277 107 H 309" />
          <path className="motif-detail" d="M 272 104 Q 262 110 264 117" strokeDasharray="2 2" />
          <circle className="motif-node" cx="293" cy="91" r="3.6" />
          <g className="motif-accent">
            <path className="motif-lidar-wave-1" d="M 256 78 A 42 16 0 0 1 330 78" />
            <path className="motif-lidar-wave-2" d="M 240 65 A 58 22 0 0 1 346 65" />
          </g>

          {/* Top payload T-slot rail */}
          <rect x="184" y="111" width="76" height="5" rx="1" className="motif-core" />
          <path className="motif-detail" d="M 194 111 V 116 M 214 111 V 116 M 234 111 V 116 M 252 111 V 116" />

          {/* Main chamfered torso chassis */}
          <path className="motif-core" d="M 126 136 L 148 116 H 320 L 340 126 V 154 L 322 164 H 146 L 126 150 Z" />
          {/* Side battery cartridge latch, 4-segment LED bar & slotted thermal louvers */}
          <g className="motif-detail">
            <rect x="184" y="124" width="102" height="30" rx="4" />
            {/* Slotted thermal intake louvers */}
            <path d="M 196 129 V 149 M 204 129 V 149 M 212 129 V 149 M 220 129 V 149 M 228 129 V 149" />
            {/* Battery cartridge bay latch */}
            <rect x="240" y="130" width="38" height="14" rx="2" />
            <line x1="259" y1="130" x2="259" y2="144" />
          </g>
          {/* 4-segment charge LED bar */}
          {[244, 250, 256, 262].map((lx, i) => (
            <rect
              key={`led-${lx}`}
              x={lx}
              y="148"
              width="3.6"
              height="2.4"
              className={i < 3 ? "motif-node" : "motif-detail"}
            />
          ))}
          {/* Downward ToF / optical-flow belly sensor */}
          <rect x="228" y="164" width="18" height="5" rx="1" className="motif-core" />
          <line x1="237" y1="169" x2="237" y2="188" className="motif-fine" />

          {/* Head, neck IMU servo, twin stereo lenses & LED headlamp strip */}
          <g transform="translate(334 136)">
            <g className="motif-dog-head">
              <path className="motif-scan" d="M 52 -6 L 132 -40 A 90 90 0 0 1 132 28 Z" />
              <g className="motif-accent">
                <path d="M 52 -6 L 132 -40 M 52 -6 L 132 28" />
                <path className="motif-lidar-wave-1" d="M 106 -29 A 62 62 0 0 1 106 17" />
              </g>
              <path className="motif-core" d="M -4 -8 L 12 -22 H 42 L 56 -10 L 52 8 L 28 12 L 6 6 Z" />
              <path className="motif-detail" d="M 16 -15 H 40 L 47 -6 H 18 Z" />
              <path className="motif-line" d="M 14 8 L 44 12 L 48 6" />
              {/* LED headlamp strip */}
              <line x1="24" y1="2" x2="46" y2="2" className="motif-accent" strokeWidth="1.8" />
              {/* Neck IMU servo joint */}
              <circle className="motif-core" cx="2" cy="0" r="8.5" />
              <circle className="motif-detail" cx="2" cy="0" r="3.6" />
              {/* Twin stereo lenses */}
              <circle className="motif-accent" cx="35" cy="-10" r="3.2" />
              <circle className="motif-accent" cx="44" cy="-9" r="3.6" />
              <circle className="motif-node" cx="44" cy="-9" r="1.9" />
            </g>
          </g>

          {/* Near-side rear leg with coaxial QDD hip drum (8-bolt ring) & damped foot pad */}
          <g transform="translate(156 146)">
            <g className="motif-dog-leg-b">
              <path className="motif-core" d="M -12 -2 L -44 76 L -30 82 L 10 8 Z" />
              {/* Machined thigh weight-relief slot & parallel pushrod cover */}
              <line x1="-14" y1="22" x2="-30" y2="58" className="motif-detail" strokeWidth="3.2" opacity="0.4" />
              <path className="motif-detail" d="M -20 8 L -51 72" strokeDasharray="3 2" />
              <circle className="motif-core" cx="0" cy="0" r="20.5" />
              <circle className="motif-detail" cx="0" cy="0" r="11.5" />
              {bolts8.map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={`qrb-${deg}`}
                    cx={Math.cos(rad) * 16}
                    cy={Math.sin(rad) * 16}
                    r="1.2"
                    className="motif-detail"
                  />
                );
              })}
              <circle className="motif-node" cx="0" cy="0" r="4.2" />
              <g transform="translate(-37 79)">
                <g className="motif-dog-knee-b">
                  <circle className="motif-core" cx="0" cy="0" r="10" />
                  <circle className="motif-detail" cx="0" cy="0" r="4.4" />
                  <path className="motif-core" d="M -5 7 L 24 73 L 32 70 L 6 4 Z" />
                  <circle className="motif-core" cx="29" cy="73" r="8" />
                  <path className="motif-detail" d="M 22 76 A 8 8 0 0 0 36 76" strokeWidth="2" />
                </g>
              </g>
            </g>
          </g>

          {/* Near-side front leg with coaxial QDD hip drum (8-bolt ring) & damped foot pad */}
          <g transform="translate(314 146)">
            <g className="motif-dog-leg-a">
              <path className="motif-core" d="M -12 -2 L -42 76 L -28 82 L 10 8 Z" />
              <line x1="-13" y1="22" x2="-28" y2="58" className="motif-detail" strokeWidth="3.2" opacity="0.4" />
              <path className="motif-detail" d="M -20 8 L -49 72" strokeDasharray="3 2" />
              <circle className="motif-core" cx="0" cy="0" r="20.5" />
              <circle className="motif-detail" cx="0" cy="0" r="11.5" />
              {bolts8.map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={`qfa-${deg}`}
                    cx={Math.cos(rad) * 16}
                    cy={Math.sin(rad) * 16}
                    r="1.2"
                    className="motif-detail"
                  />
                );
              })}
              <circle className="motif-node" cx="0" cy="0" r="4.2" />
              <g transform="translate(-35 79)">
                <g className="motif-dog-knee-a">
                  <circle className="motif-core" cx="0" cy="0" r="10" />
                  <circle className="motif-detail" cx="0" cy="0" r="4.4" />
                  <path className="motif-core" d="M -5 7 L 29 73 L 37 70 L 6 4 Z" />
                  <circle className="motif-core" cx="34" cy="73" r="8" />
                  <path className="motif-detail" d="M 27 76 A 8 8 0 0 0 41 76" strokeWidth="2" />
                </g>
              </g>
            </g>
            </g>
          </g>
        </g>
      </svg>
    );
  }

  if (kind === "rf-telemetry") {
    return (
      <svg className={frameClass} viewBox="0 0 460 280" aria-hidden="true" focusable="false">
        {/* Telemetry Radio Transceiver Ground Module */}
        <rect x="44" y="138" width="136" height="106" rx="8" className="motif-core" />
        <rect x="52" y="146" width="120" height="90" rx="5" className="motif-detail" />
        {[
          [56, 150],
          [168, 150],
          [56, 232],
          [168, 232],
        ].map(([sx, sy]) => (
          <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r="2.6" className="motif-detail" />
        ))}
        {/* OLED Telemetry Screen */}
        <rect x="64" y="158" width="84" height="48" rx="3" className="motif-core" />
        {[0, 1, 2, 3].map((b) => (
          <rect
            key={b}
            x={72 + b * 6}
            y={178 - b * 3}
            width="4"
            height={6 + b * 3}
            className={b < 3 ? "motif-node" : "motif-detail"}
          />
        ))}
        <text x="100" y="176" className="motif-label" fontSize="5.8">MAVLINK</text>
        <text x="72" y="196" className="motif-label" fontSize="5.6">RSSI -58dBm</text>

        <circle cx="72" cy="222" r="3" className="motif-node" />
        <circle cx="88" cy="222" r="3" className="motif-core" />
        <circle cx="104" cy="222" r="3" className="motif-core" />
        <text x="116" y="224" className="motif-label" fontSize="4.8">TX / RX</text>

        <rect x="38" y="182" width="6" height="22" rx="2" className="motif-core" />

        {/* Knurled SMA Connector & Articulated Dipole Antenna */}
        <rect x="158" y="124" width="14" height="14" rx="1" className="motif-core" />
        <line x1="158" y1="129" x2="172" y2="129" className="motif-detail" />
        <line x1="158" y1="133" x2="172" y2="133" className="motif-detail" />
        <polygon points="162,124 168,124 176,56 172,56" className="motif-core" />
        <circle cx="174" cy="54" r="3.6" className="motif-node" />

        {/* Pulsing RF Wavefront Arcs */}
        <g className="motif-accent">
          <path className="motif-lidar-wave-1" d="M 189 32 A 34 34 0 0 1 207 64" />
          <path className="motif-lidar-wave-2" d="M 202 14 A 62 62 0 0 1 234 71" />
          <path className="motif-lidar-wave-1" d="M 215 -5 A 92 92 0 0 1 262 80" />
        </g>

        {/* Animated Telemetry Downlink Curve */}
        <path
          d="M 358 106 C 328 178, 256 204, 182 192"
          className="motif-accent motif-downwash-stream"
          strokeDasharray="6 8"
        />
        <circle cx="294" cy="176" r="2.8" className="motif-node" />
        <circle cx="236" cy="195" r="2.4" className="motif-core" />

        {/* Hovering Micro-Quadcopter UAV flying a lively banked figure-8 loop */}
        <g className="motif-micro-drone">
          <g transform="translate(366, 82) rotate(-10)">
            <line x1="-40" y1="-18" x2="40" y2="18" className="motif-core" strokeWidth="2.4" />
            <line x1="-40" y1="18" x2="40" y2="-18" className="motif-core" strokeWidth="2.4" />
            <polygon points="-16,-8 16,-8 20,0 16,8 -16,8 -20,0" className="motif-core" />
            <circle cx="0" cy="0" r="2.8" className="motif-node" />
            {[
              [-40, -18, true],
              [40, -18, false],
              [-40, 18, false],
              [40, 18, true],
            ].map(([mx, my, cw]) => (
              <g key={`${mx}-${my}`} transform={`translate(${mx} ${my})`}>
                <ellipse cx="0" cy="0" rx="22" ry="8" className="motif-fine motif-rotor-ring" />
                <g transform="scale(1 0.36)">
                  <g className={cw ? "motif-prop-fast-cw" : "motif-prop-fast-ccw"}>
                    <path className="motif-core" d="M -20 -2 H 20 V 2 H -20 Z" />
                  </g>
                </g>
                <circle cx="0" cy="0" r="2.4" className="motif-node" />
              </g>
            ))}
          </g>
        </g>

        <text x="208" y="34" className="motif-label" fontSize="6.4">2.4GHz · LoRa LINK</text>
        <text x="208" y="218" className="motif-label" fontSize="5.4">TELEMETRY · 50Hz</text>
      </svg>
    );
  }

  if (kind === "calculus") {
    return (
      <svg className={frameClass} viewBox="0 0 360 420" aria-hidden="true" focusable="false">
        <path
          d="M 132 40 C 112 22, 92 34, 96 70 C 100 120, 108 190, 100 250 C 96 288, 76 300, 58 282"
          className="motif-line"
          strokeWidth="2.4"
        />
        <text x="122" y="58" className="motif-label" fontSize="14">b</text>
        <text x="54" y="312" className="motif-label" fontSize="14">a</text>
        <text x="128" y="170" className="motif-label" fontSize="20" fontStyle="italic">
          f(x) dx
        </text>
        <path
          d="M 300 40 C 270 38, 245 41, 222 40 C 238 58, 252 72, 262 84 C 250 98, 236 112, 220 128 C 245 127, 272 130, 302 126"
          className="motif-line"
        />
        <path d="M 150 395 C 185 392, 200 330, 240 318 C 280 306, 300 360, 352 368" className="motif-line" />
        <path
          d="M 175 396 L 175 372 L 205 372 L 205 340 L 235 340 L 235 322 L 265 322 L 265 330 L 295 330 L 295 352 L 325 352 L 325 396"
          className="motif-accent"
          strokeDasharray="4 3"
        />
        <line x1="140" y1="396" x2="356" y2="396" className="motif-detail" />
        <text x="196" y="230" className="motif-label" fontSize="15" fontStyle="italic">
          ∀ε&gt;0, ∃δ&gt;0
        </text>
        <line x1="192" y1="240" x2="318" y2="240" className="motif-detail" />
        <circle cx="240" cy="318" r="4.2" className="motif-node" />
        <circle cx="262" cy="84" r="3.4" className="motif-node" />
      </svg>
    );
  }

  // Legacy preserved variants
  return (
    <svg className={frameClass} viewBox="0 0 460 340" aria-hidden="true" focusable="false">
      <circle cx="230" cy="170" r="64" className="motif-fine motif-rotor-ring" />
      <circle cx="230" cy="170" r="32" className="motif-core" />
      <circle cx="230" cy="170" r="5" className="motif-node" />
    </svg>
  );
}
