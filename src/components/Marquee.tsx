import { Fragment } from "react";
import { Sparkle } from "./Icons";

const items = [
  "Bridal artistry",
  "Editorial beauty",
  "Social glam",
  "Hair styling",
  "Pembroke Pines + Miami",
  "By appointment",
];

export function Marquee() {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee" aria-label="Nailara Beauty services and location">
      <div className="marquee-track">
        {repeated.map((item, index) => (
          <Fragment key={`${item}-${index}`}>
            <span className="marquee-item">
              {item}
              <Sparkle className="h-2.5 w-2.5 text-gold" />
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
