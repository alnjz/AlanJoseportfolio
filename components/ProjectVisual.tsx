import React from "react";
import type { ProjectItem } from "@/lib/portfolio-data";

interface ProjectVisualProps {
  type: ProjectItem["visualType"];
  caption?: string;
  compact?: boolean;
}

export function ProjectVisual({
  type,
  caption,
  compact = false,
}: ProjectVisualProps) {
  return (
    <div className="border border-[#26364D] bg-[#080E1A] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-[#26364D] bg-[#101A2B]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#26364D]" />
          <span className="h-2 w-2 rounded-full bg-[#3478F6]/60" />
          <span className="h-2 w-2 rounded-full bg-[#48C6E5]/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B6C9]">
          Architectural Schematic · Visual Preview
        </span>
      </div>

      <div
        className={`relative w-full ${
          compact ? "h-48 sm:h-52" : "h-56 sm:h-64"
        } flex items-center justify-center p-4`}
      >
        {type === "gatekeeper" && <GatekeeperSchematic />}
        {type === "journal" && <JournalSchematic />}
        {type === "voice" && <VoiceSchematic />}
        {type === "nexora" && <NexoraSchematic />}
        {type === "eventhub" && <EventHubSchematic />}
      </div>

      {caption ? (
        <div className="px-3.5 py-2 border-t border-[#26364D] bg-[#0B1220]">
          <p className="font-mono text-[10px] tracking-wide text-[#A8B6C9] truncate">
            {caption}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function GatekeeperSchematic() {
  return (
    <svg
      viewBox="0 0 420 190"
      className="w-full h-full"
      role="img"
      aria-label="AI Gatekeeper computer vision architecture schematic"
    >
      <rect x="10" y="14" width="120" height="162" rx="2" fill="#101A2B" stroke="#26364D" />
      <rect x="24" y="30" width="92" height="72" fill="#0B1220" stroke="#48C6E5" strokeOpacity="0.55" strokeDasharray="3 3" />
      <circle cx="70" cy="58" r="14" stroke="#48C6E5" strokeWidth="1.2" fill="none" />
      <path d="M48 92 C48 78, 92 78, 92 92" stroke="#F1F5F9" strokeOpacity="0.65" strokeWidth="1.2" fill="none" />
      <text x="70" y="124" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontFamily="monospace">CAMERA STREAM</text>
      <text x="70" y="140" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">OpenCV Frame Capture</text>

      <line x1="130" y1="95" x2="156" y2="95" stroke="#3478F6" strokeOpacity="0.8" />
      <polygon points="156,92 162,95 156,98" fill="#3478F6" />

      <rect x="162" y="20" width="118" height="66" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="221" y="46" textAnchor="middle" fill="#48C6E5" fontSize="9" fontFamily="monospace">FACE RECOGNITION</text>
      <text x="221" y="64" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">Student ID Matching</text>

      <rect x="162" y="104" width="118" height="66" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="221" y="130" textAnchor="middle" fill="#48C6E5" fontSize="9" fontFamily="monospace">YOLO UNIFORM</text>
      <text x="221" y="148" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">Compliance Check</text>

      <line x1="280" y1="53" x2="306" y2="95" stroke="#3478F6" strokeOpacity="0.7" />
      <line x1="280" y1="137" x2="306" y2="95" stroke="#3478F6" strokeOpacity="0.7" />

      <rect x="306" y="42" width="104" height="106" rx="2" fill="#14233B" stroke="#3478F6" strokeOpacity="0.6" />
      <text x="358" y="74" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontFamily="monospace">FLASK API</text>
      <line x1="322" y1="88" x2="394" y2="88" stroke="#26364D" />
      <text x="358" y="106" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">Attendance Log</text>
      <text x="358" y="122" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">Compliance Status</text>
    </svg>
  );
}

function JournalSchematic() {
  return (
    <svg
      viewBox="0 0 420 190"
      className="w-full h-full"
      role="img"
      aria-label="AI Mood-Based Journaling System NLP schematic"
    >
      <rect x="16" y="18" width="175" height="154" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="30" y="38" fill="#48C6E5" fontSize="9" fontFamily="monospace">JOURNAL ENTRY</text>
      <line x1="30" y1="56" x2="174" y2="56" stroke="#26364D" />
      <line x1="30" y1="74" x2="164" y2="74" stroke="#F1F5F9" strokeOpacity="0.45" />
      <line x1="30" y1="90" x2="170" y2="90" stroke="#F1F5F9" strokeOpacity="0.32" />
      <line x1="30" y1="106" x2="148" y2="106" stroke="#F1F5F9" strokeOpacity="0.32" />
      <line x1="30" y1="122" x2="160" y2="122" stroke="#F1F5F9" strokeOpacity="0.22" />
      <rect x="30" y="138" width="76" height="20" fill="#14233B" stroke="#3478F6" strokeOpacity="0.7" />
      <text x="68" y="151" textAnchor="middle" fill="#F1F5F9" fontSize="8" fontFamily="monospace">ANALYSE</text>

      <line x1="191" y1="95" x2="220" y2="95" stroke="#3478F6" strokeOpacity="0.8" />
      <polygon points="220,92 226,95 220,98" fill="#3478F6" />

      <rect x="226" y="18" width="178" height="72" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="242" y="40" fill="#48C6E5" fontSize="9" fontFamily="monospace">NLP PIPELINE</text>
      <text x="242" y="58" fill="#F1F5F9" fontSize="8.5" fontFamily="monospace">NLTK Tokenisation</text>
      <text x="242" y="74" fill="#A8B6C9" fontSize="8.5" fontFamily="monospace">TextBlob Polarity &amp; Mood</text>

      <rect x="226" y="102" width="178" height="70" rx="2" fill="#14233B" stroke="#3478F6" strokeOpacity="0.55" />
      <text x="242" y="124" fill="#48C6E5" fontSize="9" fontFamily="monospace">GUIDED FEEDBACK</text>
      <text x="242" y="142" fill="#F1F5F9" fontSize="8.5" fontFamily="monospace">Emotion Pattern Summary</text>
      <text x="242" y="158" fill="#A8B6C9" fontSize="8.5" fontFamily="monospace">Personalised Suggestions</text>
    </svg>
  );
}

function VoiceSchematic() {
  return (
    <svg
      viewBox="0 0 420 190"
      className="w-full h-full"
      role="img"
      aria-label="Python Voice Assistant automation flow schematic"
    >
      <rect x="18" y="42" width="110" height="106" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="73" y="66" textAnchor="middle" fill="#48C6E5" fontSize="9" fontFamily="monospace">VOICE INPUT</text>
      <g stroke="#3478F6" strokeOpacity="0.85" strokeWidth="1.6">
        <line x1="45" y1="95" x2="45" y2="115" />
        <line x1="56" y1="84" x2="56" y2="126" />
        <line x1="67" y1="78" x2="67" y2="132" />
        <line x1="78" y1="88" x2="78" y2="122" />
        <line x1="89" y1="82" x2="89" y2="128" />
        <line x1="100" y1="94" x2="100" y2="116" />
      </g>

      <line x1="128" y1="95" x2="152" y2="95" stroke="#3478F6" strokeOpacity="0.75" />
      <rect x="152" y="42" width="114" height="106" rx="2" fill="#14233B" stroke="#3478F6" strokeOpacity="0.55" />
      <text x="209" y="68" textAnchor="middle" fill="#F1F5F9" fontSize="9" fontFamily="monospace">SPEECH ENGINE</text>
      <text x="209" y="92" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">SpeechRecognition</text>
      <text x="209" y="109" textAnchor="middle" fill="#A8B6C9" fontSize="8" fontFamily="monospace">Intent Dispatch</text>
      <text x="209" y="126" textAnchor="middle" fill="#48C6E5" fontSize="8" fontFamily="monospace">pyttsx3 TTS</text>

      <line x1="266" y1="95" x2="290" y2="95" stroke="#3478F6" strokeOpacity="0.75" />
      <rect x="290" y="20" width="114" height="150" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="347" y="42" textAnchor="middle" fill="#48C6E5" fontSize="9" fontFamily="monospace">ACTIONS</text>
      <text x="304" y="66" fill="#F1F5F9" fontSize="8.5" fontFamily="monospace">· Open Applications</text>
      <text x="304" y="88" fill="#F1F5F9" fontSize="8.5" fontFamily="monospace">· Web Search</text>
      <text x="304" y="110" fill="#F1F5F9" fontSize="8.5" fontFamily="monospace">· Wikipedia API</text>
      <text x="304" y="132" fill="#F1F5F9" fontSize="8.5" fontFamily="monospace">· System Time</text>
      <text x="304" y="154" fill="#A8B6C9" fontSize="8.5" fontFamily="monospace">· OS Commands</text>
    </svg>
  );
}

function NexoraSchematic() {
  return (
    <svg
      viewBox="0 0 420 190"
      className="w-full h-full"
      role="img"
      aria-label="Nexora news platform concept layout schematic"
    >
      <rect x="16" y="14" width="388" height="162" rx="2" fill="#101A2B" stroke="#26364D" />
      <rect x="16" y="14" width="388" height="28" fill="#0B1220" stroke="#26364D" />
      <text x="30" y="32" fill="#F1F5F9" fontSize="10" fontFamily="serif">NEXORA</text>
      <text x="390" y="31" textAnchor="end" fill="#48C6E5" fontSize="8" fontFamily="monospace">THE WORLD IN ONE PLACE · IN DEV</text>

      <rect x="28" y="54" width="90" height="18" fill="#14233B" stroke="#3478F6" strokeOpacity="0.65" />
      <text x="73" y="66" textAnchor="middle" fill="#F1F5F9" fontSize="7.5" fontFamily="monospace">INTERNATIONAL</text>

      <rect x="126" y="54" width="84" height="18" fill="#0B1220" stroke="#26364D" />
      <text x="168" y="66" textAnchor="middle" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">NATIONAL</text>

      <rect x="218" y="54" width="84" height="18" fill="#0B1220" stroke="#26364D" />
      <text x="260" y="66" textAnchor="middle" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">KERALA</text>

      <rect x="310" y="54" width="82" height="18" fill="#0B1220" stroke="#26364D" />
      <text x="351" y="66" textAnchor="middle" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">DISTRICT</text>

      <rect x="28" y="84" width="212" height="78" fill="#0B1220" stroke="#26364D" />
      <text x="40" y="104" fill="#48C6E5" fontSize="8" fontFamily="monospace">CONCISE BRIEFING</text>
      <line x1="40" y1="118" x2="220" y2="118" stroke="#F1F5F9" strokeOpacity="0.45" />
      <line x1="40" y1="132" x2="200" y2="132" stroke="#A8B6C9" strokeOpacity="0.45" />
      <line x1="40" y1="146" x2="180" y2="146" stroke="#A8B6C9" strokeOpacity="0.32" />

      <rect x="252" y="84" width="140" height="78" fill="#0B1220" stroke="#26364D" />
      <text x="264" y="102" fill="#48C6E5" fontSize="8" fontFamily="monospace">VERTICALS</text>
      <text x="264" y="118" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">AI &amp; Tech · Markets</text>
      <text x="264" y="134" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">Science · Sports</text>
      <text x="264" y="150" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">Entertainment · Crypto</text>
    </svg>
  );
}

function EventHubSchematic() {
  return (
    <svg
      viewBox="0 0 420 190"
      className="w-full h-full"
      role="img"
      aria-label="EventHub event management platform concept schematic"
    >
      <rect x="18" y="20" width="114" height="150" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="75" y="42" textAnchor="middle" fill="#48C6E5" fontSize="8.5" fontFamily="monospace">ROLE ACCESS</text>
      <rect x="30" y="56" width="90" height="26" fill="#0B1220" stroke="#26364D" />
      <text x="75" y="72" textAnchor="middle" fill="#F1F5F9" fontSize="8" fontFamily="monospace">Customer</text>
      <rect x="30" y="92" width="90" height="26" fill="#0B1220" stroke="#26364D" />
      <text x="75" y="108" textAnchor="middle" fill="#F1F5F9" fontSize="8" fontFamily="monospace">Vendor</text>
      <rect x="30" y="128" width="90" height="26" fill="#14233B" stroke="#3478F6" strokeOpacity="0.6" />
      <text x="75" y="144" textAnchor="middle" fill="#48C6E5" fontSize="8" fontFamily="monospace">Admin</text>

      <line x1="132" y1="95" x2="156" y2="95" stroke="#3478F6" strokeOpacity="0.75" />
      <rect x="156" y="20" width="246" height="150" rx="2" fill="#101A2B" stroke="#26364D" />
      <text x="172" y="42" fill="#48C6E5" fontSize="8.5" fontFamily="monospace">CORE MVP WORKFLOW</text>

      <rect x="172" y="56" width="102" height="44" fill="#0B1220" stroke="#26364D" />
      <text x="223" y="75" textAnchor="middle" fill="#F1F5F9" fontSize="8" fontFamily="monospace">Event &amp; Tasks</text>
      <text x="223" y="90" textAnchor="middle" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">Expense Tracking</text>

      <rect x="286" y="56" width="102" height="44" fill="#0B1220" stroke="#26364D" />
      <text x="337" y="75" textAnchor="middle" fill="#F1F5F9" fontSize="8" fontFamily="monospace">Vendor Portal</text>
      <text x="337" y="90" textAnchor="middle" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">Discovery &amp; Booking</text>

      <rect x="172" y="112" width="216" height="44" fill="#14233B" stroke="#3478F6" strokeOpacity="0.55" />
      <text x="280" y="131" textAnchor="middle" fill="#F1F5F9" fontSize="8" fontFamily="monospace">QR-BASED GUEST MANAGEMENT</text>
      <text x="280" y="146" textAnchor="middle" fill="#A8B6C9" fontSize="7.5" fontFamily="monospace">Guest Lists · Entry Check-In · Admin Oversight</text>
    </svg>
  );
}
