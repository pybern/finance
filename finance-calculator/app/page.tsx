"use client";

import { useState, type ReactNode } from "react";

type IconName =
  | "audio"
  | "camera"
  | "chat"
  | "chevron"
  | "close"
  | "grid"
  | "info"
  | "invite"
  | "lock"
  | "more"
  | "participants"
  | "record"
  | "share"
  | "sparkles";

type Participant = {
  name: string;
  initials: string;
  color: string;
  host?: boolean;
};

const participants: readonly Participant[] = [
  { name: "You", initials: "JD", color: "#526fd6", host: true },
  { name: "Sarah Chen", initials: "SC", color: "#5b8f7b" },
  { name: "Michael Torres", initials: "MT", color: "#a56871" },
  { name: "Aisha Patel", initials: "AP", color: "#8769a7" },
  { name: "Daniel Kim", initials: "DK", color: "#b07950" },
  { name: "Emily Johnson", initials: "EJ", color: "#4e8098" },
  { name: "Lucas Martin", initials: "LM", color: "#747f52" },
  { name: "Nora Williams", initials: "NW", color: "#b15f78" },
  { name: "Oliver Brown", initials: "OB", color: "#6479a5" },
] as const;

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    audio: (
      <>
        <path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
        <path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v3M8 21h8" />
      </>
    ),
    camera: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3Z" />
      </>
    ),
    chat: (
      <path d="M20 15a3 3 0 0 1-3 3H8l-5 3V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z" />
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    close: <path d="m7 7 10 10M17 7 7 17" />,
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7.5h.01" />
      </>
    ),
    invite: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0M18 8v6M15 11h6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    participants: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20a6 6 0 0 1 12 0M16 4.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6" />
      </>
    ),
    record: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
      </>
    ),
    share: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m12 15 4-4M16 11h-3a5 5 0 0 0-5 5" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3 1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4ZM18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" />
        <path d="m5.5 12 .8 2.2 2.2.8-2.2.8L5.5 18l-.8-2.2-2.2-.8 2.2-.8Z" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Avatar({
  initials,
  color,
  size = "large",
}: {
  initials: string;
  color: string;
  size?: "large" | "small";
}) {
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-full font-medium text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)] ${
        size === "large"
          ? "h-[clamp(76px,8vw,112px)] w-[clamp(76px,8vw,112px)] text-[clamp(22px,2.4vw,34px)]"
          : "h-8 w-8 text-[11px]"
      }`}
      style={{ backgroundColor: color }}
      aria-label={`${initials} avatar`}
    >
      {initials}
    </div>
  );
}

function MutedBadge({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`relative grid place-items-center rounded-full bg-[#d93025] text-white ${
        small ? "h-5 w-5" : "h-6 w-6"
      }`}
      title="Muted"
    >
      <Icon name="audio" className={small ? "h-3 w-3" : "h-3.5 w-3.5"} />
      <span className="absolute h-[1.5px] w-3.5 -rotate-45 bg-white" />
    </span>
  );
}

function ToolbarButton({
  icon,
  label,
  active = false,
  onClick,
  count,
}: {
  icon: IconName;
  label: string;
  active?: boolean;
  onClick?: () => void;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex min-w-14 flex-col items-center justify-center gap-1 rounded-md px-2 py-1.5 text-[11px] transition-colors hover:bg-white/10 ${
        active ? "text-[#2d8cff]" : "text-white"
      }`}
      aria-label={label}
    >
      <span className="relative">
        <Icon name={icon} className="h-[22px] w-[22px]" />
        {typeof count === "number" && (
          <span className="absolute -right-3 -top-1 text-[9px] font-semibold text-white">
            {count}
          </span>
        )}
      </span>
      <span>{label}</span>
    </button>
  );
}

export default function Home() {
  const [muted, setMuted] = useState(true);
  const [cameraOff, setCameraOff] = useState(true);
  const [showParticipants, setShowParticipants] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [view, setView] = useState<"gallery" | "speaker">("gallery");

  const visibleParticipants =
    view === "gallery" ? participants : participants.slice(0, 1);

  return (
    <main className="flex h-dvh min-h-[620px] flex-col overflow-hidden bg-[#111111] text-white">
      <header className="relative flex h-11 shrink-0 items-center justify-between border-b border-white/[.06] bg-[#191919] px-3">
        <button
          type="button"
          className="flex h-7 items-center gap-1.5 rounded px-2 text-xs text-zinc-200 hover:bg-white/10"
        >
          <Icon name="info" className="h-4 w-4 text-[#2d8cff]" />
          <span>Weekly Team Sync</span>
          <Icon name="chevron" className="h-3.5 w-3.5 text-zinc-400" />
        </button>
        <div className="absolute left-1/2 -translate-x-1/2 text-xs font-medium text-zinc-300">
          10:32
        </div>
        <div className="flex items-center gap-1">
          <span className="flex items-center gap-1 rounded bg-[#24372d] px-2 py-1 text-[10px] text-[#69d28c]">
            <Icon name="lock" className="h-3 w-3" />
            Encrypted
          </span>
          <button
            type="button"
            onClick={() => setView(view === "gallery" ? "speaker" : "gallery")}
            className="flex h-7 items-center gap-1.5 rounded px-2 text-xs text-zinc-300 hover:bg-white/10"
          >
            <Icon name="grid" className="h-4 w-4" />
            View
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <section className="relative flex min-w-0 flex-1 flex-col bg-[#101010]">
          <div
            className={`grid min-h-0 flex-1 gap-1.5 p-2 ${
              view === "gallery"
                ? "grid-cols-3 grid-rows-3"
                : "grid-cols-1 grid-rows-1"
            }`}
          >
            {visibleParticipants.map((participant, index) => (
              <article
                key={participant.name}
                className={`relative grid min-h-0 place-items-center overflow-hidden rounded-[3px] bg-[#242424] ${
                  index === 0 ? "ring-2 ring-inset ring-[#2d8cff]" : ""
                }`}
              >
                <Avatar initials={participant.initials} color={participant.color} />
                <div className="absolute bottom-0 left-0 flex max-w-[80%] items-center gap-1 rounded-tr bg-black/65 px-2 py-1 text-[11px] text-white">
                  <MutedBadge small />
                  <span className="truncate">{participant.name}</span>
                </div>
                {participant.host && (
                  <span className="absolute left-2 top-2 rounded bg-black/55 px-1.5 py-0.5 text-[9px] text-zinc-200">
                    Host
                  </span>
                )}
              </article>
            ))}
          </div>
          <button
            type="button"
            className="absolute right-3 top-3 rounded bg-black/55 p-1.5 text-zinc-200 hover:bg-black/80"
            aria-label="Full screen"
          >
            <Icon name="grid" className="h-4 w-4" />
          </button>
        </section>

        {showParticipants && (
          <aside className="flex w-[300px] shrink-0 flex-col border-l border-white/[.08] bg-[#1b1b1b]">
            <div className="flex h-12 items-center justify-between border-b border-white/[.08] px-4">
              <h2 className="text-sm font-semibold">Participants (9)</h2>
              <button
                type="button"
                onClick={() => setShowParticipants(false)}
                className="rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                aria-label="Close participants panel"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
            <label className="mx-3 mt-3">
              <span className="sr-only">Search participants</span>
              <input
                type="search"
                placeholder="Search"
                className="h-8 w-full rounded-md border border-white/10 bg-[#292929] px-3 text-xs text-white outline-none placeholder:text-zinc-500 focus:border-[#2d8cff]"
              />
            </label>
            <div className="mt-2 min-h-0 flex-1 overflow-y-auto px-2">
              {participants.map((participant) => (
                <div
                  key={participant.name}
                  className="group flex h-12 items-center gap-2.5 rounded px-2 hover:bg-white/[.06]"
                >
                  <Avatar
                    initials={participant.initials}
                    color={participant.color}
                    size="small"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs text-zinc-100">
                      {participant.name}
                      {participant.host ? " (Host, me)" : ""}
                    </p>
                  </div>
                  <MutedBadge small />
                  <Icon name="camera" className="h-4 w-4 text-[#e25555]" />
                  <button
                    type="button"
                    className="hidden rounded p-0.5 text-zinc-400 hover:text-white group-hover:block"
                    aria-label={`More options for ${participant.name}`}
                  >
                    <Icon name="more" className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 border-t border-white/[.08] p-3">
              <button
                type="button"
                className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded bg-[#2d8cff] text-xs font-medium hover:bg-[#2479db]"
              >
                <Icon name="invite" className="h-4 w-4" />
                Invite
              </button>
              <button
                type="button"
                className="h-8 flex-1 rounded bg-[#303030] text-xs hover:bg-[#3a3a3a]"
              >
                Mute All
              </button>
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded bg-[#303030] hover:bg-[#3a3a3a]"
                aria-label="More participant actions"
              >
                <Icon name="more" className="h-4 w-4" />
              </button>
            </div>
          </aside>
        )}
      </div>

      <footer className="relative flex h-[72px] shrink-0 items-center justify-between border-t border-white/[.06] bg-[#191919] px-3">
        <div className="flex items-center">
          <div className="flex items-center">
            <ToolbarButton
              icon="audio"
              label={muted ? "Unmute" : "Mute"}
              active={muted}
              onClick={() => setMuted(!muted)}
            />
            <button type="button" className="rounded p-1 hover:bg-white/10" aria-label="Audio settings">
              <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex items-center">
            <ToolbarButton
              icon="camera"
              label={cameraOff ? "Start Video" : "Stop Video"}
              active={cameraOff}
              onClick={() => setCameraOff(!cameraOff)}
            />
            <button type="button" className="rounded p-1 hover:bg-white/10" aria-label="Video settings">
              <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1">
          <ToolbarButton
            icon="participants"
            label="Participants"
            count={9}
            active={showParticipants}
            onClick={() => setShowParticipants(!showParticipants)}
          />
          <ToolbarButton
            icon="chat"
            label="Chat"
            active={showChat}
            onClick={() => setShowChat(!showChat)}
          />
          <ToolbarButton icon="sparkles" label="AI Companion" />
          <ToolbarButton icon="share" label="Share" active />
          <ToolbarButton icon="record" label="Record" />
          <ToolbarButton icon="more" label="More" />
        </div>

        <button
          type="button"
          className="rounded-md bg-[#e14747] px-5 py-2 text-xs font-semibold text-white hover:bg-[#c93636]"
        >
          End
        </button>
      </footer>
    </main>
  );
}
