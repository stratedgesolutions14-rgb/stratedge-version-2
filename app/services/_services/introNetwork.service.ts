import type { NetworkNode } from "@/app/services/_types/introNetwork.types";

const HUES = ["#38d6ff", "#fb315c", "#c78cfa", "#ffc857", "#7ef0a6", "#ff7a3d"];

/**
 * The intro's network: each label placed round the hub on an ellipse (x and y
 * as % of the stage), turned half a step so none sits straight above the hub,
 * and kept far enough in that its pill never runs off the stage.
 */
export function getNetworkNodes(labels: string[]): NetworkNode[] {
  const step = 360 / labels.length;
  return labels.map((label, i) => {
    const a = ((step * i - 90 + step / 2) * Math.PI) / 180;
    return {
      label,
      x: Math.round((50 + 30 * Math.cos(a)) * 10) / 10,
      y: Math.round((50 + 38 * Math.sin(a)) * 10) / 10,
      hue: HUES[i % HUES.length],
    };
  });
}

/** The ring through every label, as SVG polygon points on a 100 × 100 box. */
export function getNetworkRing(nodes: NetworkNode[]): string {
  return nodes.map((n) => `${n.x},${n.y}`).join(" ");
}
