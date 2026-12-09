import type { CSSProperties } from "react";
import { brandOf, brandSvg } from "@/services/brandLogos.service";
import { getNetworkNodes, getNetworkRing } from "@/app/services/_services/introNetwork.service";
import "@/app/services/_styles/intro-network.css";

type IntroNetworkProps = {
  /** The service's name, at the hub. */
  name: string;
  /** What it covers, one label per node. */
  labels: string[];
};

/**
 * The service intro's picture: the service at a glowing hub, linked to each
 * part of it. As it scrolls into view the links draw out from the hub, the
 * labels pop in one by one, and pulses of light run along the links.
 * Decorative: the same words are in the text beside it.
 */
export function IntroNetwork({ name, labels }: IntroNetworkProps) {
  const nodes = getNetworkNodes(labels);
  return (
    <div className="sv-net" data-reveal aria-hidden="true">
      <svg className="sv-net__links" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sv-net-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fb315c" />
            <stop offset="1" stopColor="#c78cfa" />
          </linearGradient>
        </defs>
        <polygon className="sv-net__ring" points={getNetworkRing(nodes)} />
        {nodes.map((n, i) => (
          <line
            key={n.label}
            className="sv-net__link"
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            pathLength={1}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </svg>

      {nodes.map((n, i) => (
        <span
          key={`pulse-${n.label}`}
          className="sv-net__pulse"
          style={{ "--x": `${n.x}%`, "--y": `${n.y}%`, "--i": i, "--c": n.hue } as CSSProperties}
        />
      ))}

      <span className="sv-net__hub">
        <span className="sv-net__hub-ring" />
        <span className="sv-net__hub-name">{name}</span>
      </span>

      {nodes.map((n, i) => {
        const logo = brandOf(`${n.label} `);
        return (
          <span
            key={n.label}
            className="sv-net__node"
            style={{ "--x": `${n.x}%`, "--y": `${n.y}%`, "--i": i, "--c": n.hue } as CSSProperties}
          >
            {logo ? <span className="sv-net__logo" dangerouslySetInnerHTML={{ __html: brandSvg[logo] }} /> : <i />}
            {n.label}
          </span>
        );
      })}
    </div>
  );
}
