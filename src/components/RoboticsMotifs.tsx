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
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle
        className={`motif-fine ${ccw ? "motif-rotor-ring-ccw" : "motif-rotor-ring"}`}
        cx="0"
        cy="0"
        r="63"
      />
      <path className="motif-accent motif-slipstream" d="M -48 -30 A 56 56 0 0 1 36 -43" />
      <path className="motif-accent motif-slipstream" d="M 48 30 A 56 56 0 0 1 -36 43" />
      <circle className="motif-core" cx="0" cy="0" r="19" />
      <circle className="motif-detail" cx="0" cy="0" r="11" />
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
          <path
            className="motif-detail"
            d="M -3 -3 C -10 -18 -9 -43 -2 -59 C -1 -61 2 -61 3 -58 C 7 -42 5 -18 3 -3 Z"
          />
          <path
            className="motif-detail"
            d="M 3 3 C 10 18 9 43 2 59 C 1 61 -2 61 -3 58 C -7 42 -5 18 -3 3 Z"
          />
          <path className="motif-detail" d="M -15 0 H 15" />
        </g>
      </g>
      <circle
        className={primaryNode ? "motif-node" : "motif-core"}
        cx="0"
        cy="0"
        r={primaryNode ? "4.2" : "3.8"}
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
  return (
    <g>
      <path
        className="motif-line"
        d={`M ${armX} ${armY - 3} L ${cx} ${cy + 2} M ${armX} ${armY + 3} L ${cx} ${cy + 7}`}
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
      <rect className="motif-core" x={cx - 8} y={cy - 3} width="16" height="10" rx="3" />
      <ellipse className="motif-core" cx={cx} cy={cy - 3} rx="8" ry="3.4" />
      {/* 3D foreshortened spinning propeller plane */}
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
          <path
            className="motif-detail"
            d="M -3.5 -2 C -10 -16 -9 -35 -2 -47 C 0 -49 2 -49 3 -46 C 7 -34 5 -16 3.5 -2 Z"
          />
          <path
            className="motif-detail"
            d="M 3.5 2 C 10 16 9 35 2 47 C 0 49 -2 49 -3 46 C -7 34 -5 16 -3.5 2 Z"
          />
          <path className="motif-line" d="M -12 0 H 12" />
        </g>
      </g>
      <circle
        className={primaryNode ? "motif-node" : "motif-detail"}
        cx={cx}
        cy={cy - 5}
        r={primaryNode ? "3.8" : "2.8"}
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
  return (
    <g>
      <circle className="motif-fine motif-rotor-ring" cx={cx} cy={cy} r="41" />
      <circle className="motif-core" cx={cx} cy={cy} r="36" />
      <circle className="motif-line" cx={cx} cy={cy} r="23" />
      <g transform={`translate(${cx} ${cy})`}>
        <g className="motif-detail motif-wheel-spin">
          <path d="M -23 0 H 23" />
          <path d="M -11.5 -19.9 L 11.5 19.9" />
          <path d="M 11.5 -19.9 L -11.5 19.9" />
        </g>
      </g>
      <circle className="motif-core" cx={cx} cy={cy} r="10.5" />
      <circle
        className={primaryNode ? "motif-node" : "motif-detail"}
        cx={cx}
        cy={cy}
        r={primaryNode ? "4" : "3"}
      />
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
        {/* Stationary Airspace HUD calibration reticles */}
        <g className="motif-fine">
          <path d="M 34 48 V 32 H 50 M 446 48 V 32 H 430 M 34 332 V 348 H 50 M 446 332 V 348 H 430" />
          <path d="M 26 190 H 44 M 436 190 H 454 M 240 342 V 360" />
        </g>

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
          <g className="motif-detail">
            <path d="M 198 158 L 176 149 L 182 132 L 154 126 L 160 110 L 134 104" />
            <path d="M 282 158 L 304 149 L 298 132 L 326 126 L 320 110 L 346 104" />
            <path d="M 198 222 L 176 231 L 182 248 L 154 254 L 160 270 L 134 276" />
            <path d="M 282 222 L 304 231 L 298 248 L 326 254 L 320 270 L 346 276" />
          </g>

          {/* Central octagonal carbon fuselage & flight-controller stack */}
          <path
            className="motif-core"
            d="M 218 122 H 262 L 282 152 V 228 L 262 258 H 218 L 198 228 V 152 Z"
          />
          <path
            className="motif-detail"
            d="M 224 132 H 256 L 271 156 V 224 L 256 248 H 224 L 209 224 V 156 Z"
          />

          {/* Forward 2-axis stabilized gimbal camera */}
          <path className="motif-core" d="M 224 122 V 105 H 256 V 122" />
          <rect className="motif-core" x="229" y="95" width="22" height="14" rx="3.5" />
          <path className="motif-line" d="M 234 95 V 90 H 246 V 95" />

          {/* Flight controller PCB, battery straps & GPS/LiDAR dome */}
          <g className="motif-detail">
            <rect x="219" y="169" width="42" height="42" rx="5" />
            <rect x="224" y="141" width="32" height="8" rx="2" />
            <rect x="224" y="231" width="32" height="8" rx="2" />
            <circle cx="225" cy="175" r="1.8" />
            <circle cx="255" cy="175" r="1.8" />
            <circle cx="225" cy="205" r="1.8" />
            <circle cx="255" cy="205" r="1.8" />
          </g>
          <circle className="motif-core" cx="240" cy="190" r="15" />
          <path className="motif-detail" d="M 230 190 H 250 M 240 180 V 200" />
          <circle className="motif-node" cx="240" cy="190" r="4.8" />

          {/* Rear dual-diversity V-antennas */}
          <path className="motif-line" d="M 227 258 L 211 288 M 253 258 L 269 288" />
          <circle className="motif-core" cx="210" cy="290" r="3.2" />
          <circle className="motif-core" cx="270" cy="290" r="3.2" />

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
        <g transform="rotate(-5 250 170)">
          {/* Stationary ground LiDAR target & expanding aerodynamic downwash vortex rings */}
          <g transform="translate(250 296)">
            <ellipse className="motif-accent motif-downwash-ring-1" cx="0" cy="0" rx="44" ry="11" />
            <ellipse className="motif-accent motif-downwash-ring-2" cx="0" cy="0" rx="68" ry="17" />
            <ellipse className="motif-accent" cx="0" cy="0" rx="56" ry="14" />
            <ellipse className="motif-fine" cx="0" cy="0" rx="26" ry="6.5" />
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

            {/* Retractable carbon T-skid landing gear */}
            <g className="motif-line">
              <path d="M 218 168 L 196 210 L 182 256" />
              <path d="M 142 246 L 222 268" />
              <path d="M 282 168 L 304 210 L 318 256" />
              <path d="M 278 268 L 358 246" />
            </g>
            <path className="motif-detail" d="M 196 210 L 234 174 M 304 210 L 266 174" />

            {/* Underslung 3-axis stabilized EO/LiDAR gimbal turret */}
            <ellipse className="motif-detail" cx="250" cy="172" rx="22" ry="6.5" />
            <path className="motif-line" d="M 232 174 V 192 C 232 205 268 205 268 192 V 174" />
            <circle className="motif-core" cx="250" cy="193" r="14" />
            <ellipse className="motif-accent" cx="255" cy="195" rx="5" ry="6" />

            {/* Rear & side hexacopter rotor booms */}
            <HexRotor cx={158} cy={96} armX={224} armY={138} bladeFlip={1} />
            <HexRotor cx={342} cy={96} armX={276} armY={138} bladeFlip={-1} />
            <HexRotor cx={82} cy={150} armX={204} armY={150} bladeFlip={-1} primaryNode />
            <HexRotor cx={418} cy={150} armX={296} armY={150} bladeFlip={1} primaryNode />

            {/* Central hexagonal sandwich avionics deck */}
            <path className="motif-core" d="M 206 160 L 228 148 H 272 L 294 160 L 272 172 H 228 Z" />
            <path className="motif-core" d="M 202 146 L 226 132 H 274 L 298 146 L 274 160 H 226 Z" />
            <path className="motif-detail" d="M 226 160 V 172 M 274 160 V 172 M 205 148 V 160 M 295 148 V 160" />
            <ellipse className="motif-detail" cx="250" cy="145" rx="23" ry="9" />

            {/* Folding RTK / GPS mast */}
            <path className="motif-line" d="M 250 140 V 100" />
            <ellipse className="motif-core" cx="250" cy="98" rx="13" ry="5" />
            <circle className="motif-node" cx="250" cy="98" r="3.8" />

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
        {/* Multi-grade off-road terrain datum */}
        <path className="motif-line" d="M 18 282 H 170 L 216 268 H 282 L 322 282 H 348 L 408 266 H 482" />
        <path className="motif-fine" d="M 54 282 L 46 292 M 112 282 L 104 292 M 246 268 L 238 278 M 442 266 L 434 276" />

        {/* Forward stereo-vision / terrain-LiDAR scan cone */}
        <path className="motif-scan" d="M 354 58 L 480 148 L 458 252 Z" />
        <g className="motif-accent">
          <path d="M 354 58 L 480 148 M 354 58 L 458 252" />
          <path className="motif-lidar-wave-1" d="M 438 118 A 108 108 0 0 1 422 192" />
          <path className="motif-lidar-wave-1" d="M 122 52 A 16 16 0 0 1 124 32" />
          <path className="motif-lidar-wave-2" d="M 111 58 A 27 27 0 0 1 115 26" />
        </g>

        {/* Armored rover electronics hull */}
        <path className="motif-core" d="M 134 130 L 152 114 H 328 L 354 130 L 346 158 H 140 Z" />
        <g className="motif-detail">
          <path d="M 160 114 V 106 H 298 V 114" />
          <rect x="162" y="123" width="36" height="22" rx="2.5" />
          <rect x="204" y="123" width="36" height="22" rx="2.5" />
          <rect x="246" y="123" width="36" height="22" rx="2.5" />
        </g>

        {/* Rear RF telemetry whip mast */}
        <rect className="motif-core" x="144" y="102" width="8" height="12" rx="1.5" />
        <path className="motif-line" d="M 148 102 L 136 42" />
        <circle className="motif-node" cx="136" cy="42" r="3.8" />

        {/* Front pan-tilt stereo camera & LiDAR perception tower */}
        <path className="motif-core" d="M 318 114 L 332 64 H 342 L 328 114 Z" />
        <rect className="motif-core" x="318" y="47" width="40" height="18" rx="4" />
        <circle className="motif-accent" cx="330" cy="56" r="3.8" />
        <circle className="motif-accent" cx="348" cy="56" r="3.8" />

        {/* 3 rugged cleated off-road wheels */}
        <RoverWheel cx={114} cy={244} />
        <RoverWheel cx={248} cy={230} />
        <RoverWheel cx={388} cy={230} primaryNode />

        {/* Authentic 6-wheel rocker-bogie differential suspension linkage */}
        <path className="motif-core" d="M 212 138 L 331 146 L 393 226 L 383 234 L 325 158 L 212 150 Z" />
        <path className="motif-core" d="M 207 139 L 217 149 L 179 189 L 169 179 Z" />
        <path className="motif-core" d="M 110 239 L 173 177 L 252 225 L 245 235 L 174 191 L 118 249 Z" />

        {/* Differential & bogie pivot bearings */}
        <circle className="motif-core" cx="328" cy="152" r="7.5" />
        <circle className="motif-core" cx="212" cy="144" r="13" />
        <circle className="motif-node" cx="212" cy="144" r="4.8" />
        <circle className="motif-core" cx="174" cy="184" r="10" />
        <circle className="motif-node" cx="174" cy="184" r="4" />
      </svg>
    );
  }

  if (kind === "robot-arm") {
    return (
      <svg className={frameClass} viewBox="0 0 460 360" aria-hidden="true" focusable="false">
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
        <g transform="translate(424 174)">
          <g className="motif-accent motif-reticle-pulse">
            <circle cx="0" cy="0" r="13" />
            <path d="M -20 0 H -11 M 11 0 H 20 M 0 -20 V -11 M 0 11 V 20" />
          </g>
        </g>

        {/* Bolted pedestal base & J1 rotating waist turret */}
        <rect className="motif-core" x="72" y="316" width="108" height="18" rx="3" />
        <rect className="motif-core" x="84" y="304" width="84" height="12" rx="2" />
        <path className="motif-core" d="M 90 304 L 96 252 H 156 L 162 304 Z" />
        <path className="motif-detail" d="M 93 282 H 159 M 84 316 V 334 M 168 316 V 334" />

        {/* Flexible corrugated dress-pack cable loop */}
        <path className="motif-detail" d="M 92 286 C 56 274 54 216 96 194 C 132 176 158 132 196 114" />

        {/* Hydraulic / servo balance cylinder */}
        <path className="motif-core" d="M 153 276 L 175 218 L 185 222 L 163 280 Z" />
        <path className="motif-line" d="M 180 220 L 197 176" />

        {/* Upper arm structural cast boom (J2 -> J3) */}
        <path className="motif-core" d="M 106 239 L 201 111 L 235 136 L 146 266 Z" />
        <path className="motif-detail" d="M 132 233 L 198 142 L 212 152 L 146 243 Z" />

        {/* J2 shoulder harmonic-drive drum */}
        <circle className="motif-core" cx="126" cy="252" r="26" />
        <circle className="motif-detail" cx="126" cy="252" r="17" />
        <path className="motif-detail" d="M 114 252 H 138 M 126 240 V 264" />
        <circle className="motif-node" cx="126" cy="252" r="5" />

        {/* Articulated forearm & gripper assembly pivoting around J3 */}
        <g className="motif-arm-forearm">
          <path className="motif-core" d="M 202 112 L 174 92 L 188 72 L 218 94 Z" />
          <path className="motif-detail" d="M 181 84 L 206 102 M 186 77 L 211 95" />
          <path className="motif-core" d="M 222 106 L 348 142 L 342 168 L 214 142 Z" />
          <path className="motif-line" d="M 295 127 L 289 157" />
          <path className="motif-detail" d="M 301 129 L 295 159" />

          <circle className="motif-core" cx="218" cy="124" r="21" />
          <circle className="motif-detail" cx="218" cy="124" r="12" />
          <circle className="motif-node" cx="218" cy="124" r="4.5" />

          <circle className="motif-core" cx="346" cy="156" r="14" />
          <circle className="motif-detail" cx="346" cy="156" r="5" />
          <path className="motif-core" d="M 358 148 L 382 155 L 376 177 L 352 170 Z" />
          <path className="motif-core" d="M 382 156 L 408 148 L 426 160 L 423 166 L 406 158 L 381 163 Z" />
          <path className="motif-core" d="M 377 175 L 399 194 L 420 190 L 419 183 L 401 185 L 379 169 Z" />
          <circle className="motif-node" cx="424" cy="174" r="4.2" />
        </g>
      </svg>
    );
  }

  if (kind === "quadruped-robot") {
    return (
      <svg className={frameClass} viewBox="0 0 480 340" aria-hidden="true" focusable="false">
        <path className="motif-line" d="M 26 306 H 454" />
        <path
          className="motif-fine"
          d="M 60 306 V 313 M 120 306 V 313 M 180 306 V 313 M 240 306 V 313 M 300 306 V 313 M 360 306 V 313 M 420 306 V 313"
        />
        <path
          className="motif-accent motif-gait-arc"
          strokeDasharray="6 6"
          d="M 118 302 Q 152 262 188 302 M 280 302 Q 316 262 352 302"
        />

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

          {/* Tail actuator */}
          <g transform="translate(126 142)">
            <g className="motif-dog-tail">
              <path className="motif-line" d="M 0 -4 L -21 -13 L -25 -5 L 0 6" />
              <circle className="motif-detail" cx="-23" cy="-9" r="2.8" />
            </g>
          </g>

          {/* Top 3D LiDAR puck & radar waves */}
          <path className="motif-core" d="M 272 116 L 278 94 H 308 L 314 116 Z" />
          <rect className="motif-accent" x="277" y="99" width="32" height="7" />
          <circle className="motif-node" cx="293" cy="94" r="3.8" />
          <g className="motif-accent">
            <path className="motif-lidar-wave-1" d="M 256 78 A 42 16 0 0 1 330 78" />
            <path className="motif-lidar-wave-2" d="M 240 65 A 58 22 0 0 1 346 65" />
          </g>

          {/* Main torso */}
          <path className="motif-core" d="M 126 136 L 148 116 H 320 L 340 126 V 154 L 322 164 H 146 L 126 150 Z" />
          <g className="motif-detail">
            <rect x="188" y="125" width="96" height="28" rx="4" />
            <path d="M 202 130 V 148 M 212 130 V 148 M 222 130 V 148 M 232 130 V 148" />
          </g>

          {/* Head & stereo-vision scan cone */}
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
              <circle className="motif-core" cx="2" cy="0" r="8" />
              <circle className="motif-detail" cx="2" cy="0" r="3.5" />
              <circle className="motif-accent" cx="42" cy="-10" r="3.8" />
              <circle className="motif-node" cx="42" cy="-10" r="2.2" />
            </g>
          </g>

          {/* Near-side rear leg (Phase B) */}
          <g transform="translate(156 146)">
            <g className="motif-dog-leg-b">
              <path className="motif-core" d="M -12 -2 L -44 76 L -30 82 L 10 8 Z" />
              <path className="motif-detail" d="M -20 8 L -51 72" />
              <circle className="motif-core" cx="0" cy="0" r="20" />
              <circle className="motif-detail" cx="0" cy="0" r="11" />
              <circle className="motif-node" cx="0" cy="0" r="4.5" />
              <g transform="translate(-37 79)">
                <g className="motif-dog-knee-b">
                  <circle className="motif-core" cx="0" cy="0" r="9.5" />
                  <path className="motif-core" d="M -5 7 L 24 73 L 32 70 L 6 4 Z" />
                  <circle className="motif-core" cx="29" cy="73" r="7.5" />
                </g>
              </g>
            </g>
          </g>

          {/* Near-side front leg (Phase A) */}
          <g transform="translate(314 146)">
            <g className="motif-dog-leg-a">
              <path className="motif-core" d="M -12 -2 L -42 76 L -28 82 L 10 8 Z" />
              <path className="motif-detail" d="M -20 8 L -49 72" />
              <circle className="motif-core" cx="0" cy="0" r="20" />
              <circle className="motif-detail" cx="0" cy="0" r="11" />
              <circle className="motif-node" cx="0" cy="0" r="4.5" />
              <g transform="translate(-35 79)">
                <g className="motif-dog-knee-a">
                  <circle className="motif-core" cx="0" cy="0" r="9.5" />
                  <path className="motif-core" d="M -5 7 L 29 73 L 37 70 L 6 4 Z" />
                  <circle className="motif-core" cx="34" cy="73" r="7.5" />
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

        {/* Hovering Micro-Quadcopter UAV with 4 fast-spinning rotors */}
        <g className="motif-quad-airframe" style={{ transformOrigin: "366px 82px" }}>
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
