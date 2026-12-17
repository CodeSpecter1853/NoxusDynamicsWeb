import React from 'react';

export function ClosedLoopDiagram() {
  return (
    <div className="border-2 border-[#1a1c1c] bg-white p-4 sm:p-6 shadow-[6px_6px_0px_0px_#1a1c1c]">
      <div className="flex items-center justify-between border-b border-[#1a1c1c]/20 pb-3 mb-4">
        <span className="font-mono-terminal text-[11px] font-bold tracking-widest uppercase text-[#14532d]">
          Fig 01 // On-Device Closed-Loop Control
        </span>
        <span className="font-mono-terminal text-[10px] uppercase tracking-widest text-[#1a1c1c]/60">
          ARM / ESP32 Firmware
        </span>
      </div>
      <svg
        viewBox="0 0 840 310"
        className="w-full h-auto"
        role="img"
        aria-label="Closed-loop control diagram: Sensors feed environmental readings to the edge controller, which drives cooling, dehumidification, lights, shutters, and sub-irrigation, whose effects are measured back by sensors."
      >
        <defs>
          <marker
            id="lamina-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1a1c1c" />
          </marker>
          <marker
            id="lamina-arrow-green"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d" />
          </marker>
        </defs>

        {/* Background grid */}
        <rect x="0" y="0" width="840" height="310" fill="#f9f9f9" />

        {/* Node 1: Sensors */}
        <g transform="translate(24, 65)">
          <rect x="0" y="0" width="185" height="125" fill="#ffffff" stroke="#1a1c1c" strokeWidth="2.5" />
          <rect x="0" y="0" width="185" height="28" fill="#1a1c1c" />
          <text x="12" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">
            01 // SENSORS
          </text>
          <text x="12" y="52" fill="#1a1c1c" fontSize="13" fontWeight="700">
            Chamber Telemetry
          </text>
          <text x="12" y="74" fill="#4b5563" fontSize="11" fontFamily="monospace">
            • Temperature &amp; RH
          </text>
          <text x="12" y="92" fill="#4b5563" fontSize="11" fontFamily="monospace">
            • VPD calculation
          </text>
          <text x="12" y="110" fill="#4b5563" fontSize="11" fontFamily="monospace">
            • Reservoir &amp; tray state
          </text>
        </g>

        {/* Arrow 1 -> 2 */}
        <line
          x1="209"
          y1="127"
          x2="275"
          y2="127"
          stroke="#1a1c1c"
          strokeWidth="2.5"
          markerEnd="url(#lamina-arrow)"
        />
        <text x="218" y="116" fill="#14532d" fontSize="10" fontWeight="700" fontFamily="monospace">
          READINGS
        </text>

        {/* Node 2: Edge Controller */}
        <g transform="translate(282, 55)">
          <rect x="4" y="4" width="225" height="145" fill="#14532d" />
          <rect x="0" y="0" width="225" height="145" fill="#ffffff" stroke="#15803d" strokeWidth="3" />
          <rect x="0" y="0" width="225" height="30" fill="#15803d" />
          <text x="12" y="19" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">
            02 // EDGE CONTROLLER
          </text>
          <text x="12" y="54" fill="#1a1c1c" fontSize="14" fontWeight="800">
            ARM / ESP32 State Machine
          </text>
          <text x="12" y="76" fill="#374151" fontSize="11" fontFamily="monospace">
            • Pre-programmed recipes
          </text>
          <text x="12" y="94" fill="#374151" fontSize="11" fontFamily="monospace">
            • Per-row independent MCU
          </text>
          <text x="12" y="112" fill="#374151" fontSize="11" fontFamily="monospace">
            • VPD &amp; DLI target tracking
          </text>
          <text x="12" y="132" fill="#14532d" fontSize="10" fontWeight="700" fontFamily="monospace">
            NO CLOUD REQUIRED
          </text>
        </g>

        {/* Arrow 2 -> 3 */}
        <line
          x1="511"
          y1="127"
          x2="577"
          y2="127"
          stroke="#1a1c1c"
          strokeWidth="2.5"
          markerEnd="url(#lamina-arrow)"
        />
        <text x="519" y="116" fill="#14532d" fontSize="10" fontWeight="700" fontFamily="monospace">
          CONTROL
        </text>

        {/* Node 3: Actuators */}
        <g transform="translate(584, 38)">
          <rect x="0" y="0" width="232" height="178" fill="#ffffff" stroke="#1a1c1c" strokeWidth="2.5" />
          <rect x="0" y="0" width="232" height="28" fill="#1a1c1c" />
          <text x="12" y="18" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">
            03 // ACTUATORS
          </text>
          <text x="12" y="50" fill="#1a1c1c" fontSize="12" fontWeight="700" fontFamily="monospace">
            1. Cooling module (Pro)
          </text>
          <text x="12" y="74" fill="#1a1c1c" fontSize="12" fontWeight="700" fontFamily="monospace">
            2. Dehumidification (Pro)
          </text>
          <text x="12" y="98" fill="#1a1c1c" fontSize="12" fontWeight="700" fontFamily="monospace">
            3. Full-spectrum lights
          </text>
          <text x="12" y="122" fill="#1a1c1c" fontSize="12" fontWeight="700" fontFamily="monospace">
            4. Motorised blackout shutters
          </text>
          <text x="12" y="146" fill="#1a1c1c" fontSize="12" fontWeight="700" fontFamily="monospace">
            5. Ebb-and-flow sub-irrigation
          </text>
          <text x="12" y="167" fill="#4b5563" fontSize="10" fontFamily="monospace">
            24-tray enclosed chassis
          </text>
        </g>

        {/* Feedback loop line: Actuators bottom -> Sensors bottom */}
        <path
          d="M 700 216 L 700 264 L 116 264 L 116 198"
          fill="none"
          stroke="#15803d"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          markerEnd="url(#lamina-arrow-green)"
        />
        <rect x="276" y="250" width="268" height="26" fill="#f0fdf4" stroke="#15803d" strokeWidth="1.5" />
        <text x="410" y="267" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="700" fontFamily="monospace">
          CLOSED-LOOP FEEDBACK TO SENSORS
        </text>
      </svg>
    </div>
  );
}
