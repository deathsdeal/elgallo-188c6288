import anchor from "@/assets/flash/anchor.svg";
import cherries from "@/assets/flash/cherries.svg";
import crossedArrows from "@/assets/flash/crossed-arrows.svg";
import dagger from "@/assets/flash/dagger.svg";
import dice from "@/assets/flash/dice.svg";
import eightBall from "@/assets/flash/eight-ball.svg";
import heartBanner from "@/assets/flash/heart-banner.svg";
import horseshoe from "@/assets/flash/horseshoe.svg";
import lightningBolt from "@/assets/flash/lightning-bolt.svg";
import moonStar from "@/assets/flash/moon-star.svg";
import nauticalStar from "@/assets/flash/nautical-star.svg";
import spade from "@/assets/flash/spade.svg";

/**
 * The flash sheet: small, quick designs in black and red. The drawings in
 * assets/flash were made for this site, so there is no licence to worry about.
 * To add one, drop an SVG there and add a line here.
 */
export const flashDesigns = [
  { name: "Heart & Banner", note: "Add a name", src: heartBanner },
  { name: "Dagger", note: "Black & red", src: dagger },
  { name: "Lightning Bolt", note: "Black & red", src: lightningBolt },
  { name: "Nautical Star", note: "Black & red", src: nauticalStar },
  { name: "Anchor", note: "Black & red", src: anchor },
  { name: "Lucky Horseshoe", note: "Black & red", src: horseshoe },
  { name: "Cherries", note: "Black & red", src: cherries },
  { name: "Moon & Star", note: "Black & red", src: moonStar },
  { name: "Eight Ball", note: "Black only", src: eightBall },
  { name: "Dice", note: "Black & red", src: dice },
  { name: "Spade", note: "Black only", src: spade },
  { name: "Crossed Arrows", note: "Black & red", src: crossedArrows },
];
