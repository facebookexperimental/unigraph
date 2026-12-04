// Copyright (c) Meta Platforms, Inc. and affiliates.

import type { SidebarPanel } from "../__generated__/ts/SidebarPanel";

const BUILTIN_SIDEBAR_PANEL_RECORD = {
  None: true,
  Simulation: true,
  GraphInfo: true,
  TraversalConfigEditor: true,
  MinCut: true,
  DebugPanel: true,
  ExportGraph: true,
} satisfies Record<SidebarPanel, true>;

const BUILTIN_SIDEBAR_PANELS: ReadonlySet<string> = new Set(
  Object.keys(BUILTIN_SIDEBAR_PANEL_RECORD),
);

export function isBuiltinSidebarPanel(id: string): id is SidebarPanel {
  return BUILTIN_SIDEBAR_PANELS.has(id);
}

export function resolveSelectedSidebarPanel(
  builtinPanel: SidebarPanel | undefined,
  customPanelId: string | null,
): string {
  const builtin = builtinPanel ?? "None";
  return builtin !== "None" ? builtin : (customPanelId ?? "None");
}

export interface SidebarSelectionUpdate {
  nextCustomPanelId: string | null;
  nextBuiltinPanel?: SidebarPanel;
}

/**
 * Computes the next built-in and custom sidebar panel state when a tab is
 * clicked. Custom PanelTabPlugin IDs are not part of Rust's closed
 * `SidebarPanel` enum, so they live in React state while `graph_settings`
 * only ever receives valid built-in enum variants.
 */
export function selectSidebarPanelTab(
  clickedTab: string,
  builtinPanel: SidebarPanel | undefined,
  customPanelId: string | null,
): SidebarSelectionUpdate {
  const currentBuiltin = builtinPanel ?? "None";
  const currentSelected = resolveSelectedSidebarPanel(
    currentBuiltin,
    customPanelId,
  );
  const next = currentSelected === clickedTab ? "None" : clickedTab;

  if (isBuiltinSidebarPanel(next)) {
    return {
      nextCustomPanelId: null,
      nextBuiltinPanel: next !== currentBuiltin ? next : undefined,
    };
  }

  return {
    nextCustomPanelId: next,
    nextBuiltinPanel: currentBuiltin !== "None" ? "None" : undefined,
  };
}
