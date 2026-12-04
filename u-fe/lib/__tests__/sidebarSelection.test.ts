// Copyright (c) Meta Platforms, Inc. and affiliates.

import { describe, expect, it } from "vitest";
import {
  isBuiltinSidebarPanel,
  resolveSelectedSidebarPanel,
  selectSidebarPanelTab,
} from "../sidebarSelection";

describe("sidebarSelection", () => {
  it("opens and closes a custom panel without touching graph settings", () => {
    const open = selectSidebarPanelTab("QueryConfig", "None", null);
    expect(open).toEqual({
      nextCustomPanelId: "QueryConfig",
      nextBuiltinPanel: undefined,
    });
    expect(resolveSelectedSidebarPanel("None", open.nextCustomPanelId)).toBe(
      "QueryConfig",
    );

    const close = selectSidebarPanelTab(
      "QueryConfig",
      "None",
      open.nextCustomPanelId,
    );
    expect(close).toEqual({
      nextCustomPanelId: null,
      nextBuiltinPanel: undefined,
    });
    expect(resolveSelectedSidebarPanel("None", close.nextCustomPanelId)).toBe(
      "None",
    );
  });

  it("clears built-in panel in graph settings when switching to a custom panel", () => {
    const update = selectSidebarPanelTab("QueryConfig", "GraphInfo", null);
    expect(update).toEqual({
      nextCustomPanelId: "QueryConfig",
      nextBuiltinPanel: "None",
    });
  });

  it("clears custom panel when switching to a built-in panel", () => {
    const update = selectSidebarPanelTab("GraphInfo", "None", "QueryConfig");
    expect(update).toEqual({
      nextCustomPanelId: null,
      nextBuiltinPanel: "GraphInfo",
    });
  });

  it("lets a programmatically opened built-in panel override an open custom panel and closes cleanly", () => {
    expect(resolveSelectedSidebarPanel("MinCut", "QueryConfig")).toBe("MinCut");

    const close = selectSidebarPanelTab("MinCut", "MinCut", "QueryConfig");
    expect(close).toEqual({
      nextCustomPanelId: null,
      nextBuiltinPanel: "None",
    });
  });

  it("never emits a non-builtin panel as nextBuiltinPanel", () => {
    const update = selectSidebarPanelTab(
      "CustomPluginA",
      "TraversalConfigEditor",
      "CustomPluginB",
    );
    expect(update.nextCustomPanelId).toBe("CustomPluginA");
    expect(
      update.nextBuiltinPanel == null ||
        isBuiltinSidebarPanel(update.nextBuiltinPanel),
    ).toBe(true);
  });
});
