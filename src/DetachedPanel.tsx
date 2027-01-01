import { invoke } from "@tauri-apps/api/core";
import { Maximize2, Minus, X } from "lucide-react";
import type { ActivePanelId } from "@/types/sky";
import { renderPanelBody } from "./ToolPanels";
export function DetachedPanel({ id }: { id: Exclude<ActivePanelId, null> }) {
  const action = (value: string) => { void invoke("panel_window_action", { action: value }).catch(console.error); };
  const titles: Partial<Record<Exclude<ActivePanelId, null>, string>> = {
    planets: "惑星ツール", display: "表示設定", settings: "設定", search: "検索",
    observation: "観測", time: "時刻", locations: "観測地点", calculator: "天文計算",
  };
  return <main className="flex h-[100dvh] flex-col overflow-hidden bg-[var(--bg-canvas)] p-1.5 text-[var(--text-primary)]">
    <header className="liquid-glass-sheet mb-2 flex h-11 shrink-0 items-center gap-2 rounded-2xl px-3">
      <div className="flex h-full flex-1 cursor-grab select-none items-center text-sm font-semibold"
        onPointerDown={(e) => { if (e.button === 0 && e.detail < 2) action("drag"); }}
        onDoubleClick={() => action("maximize")}>StarCrane · {titles[id] ?? id}</div>
      <button aria-label="最小化" onClick={() => action("minimize")} className="rounded-full p-1.5 hover:bg-white/10"><Minus size={15} /></button>
      <button aria-label="最大化" onClick={() => action("maximize")} className="rounded-full p-1.5 hover:bg-white/10"><Maximize2 size={15} /></button>
      <button aria-label="閉じる" onClick={() => action("close")} className="rounded-full p-1.5 hover:bg-red-500/30"><X size={16} /></button>
    </header>
    <section className="starcrane-detached-body liquid-glass-sheet min-h-0 min-w-0 flex-1 overflow-hidden rounded-3xl">{renderPanelBody(id)}</section>
  </main>;
}
