import anubis from "@/assets/portfolio-web/anubis.webp";
import anubisSm from "@/assets/portfolio-web/anubis-sm.webp";
import wings from "@/assets/portfolio-web/wings.webp";
import wingsSm from "@/assets/portfolio-web/wings-sm.webp";
import lotus from "@/assets/portfolio-web/lotus.webp";
import lotusSm from "@/assets/portfolio-web/lotus-sm.webp";
import batman from "@/assets/portfolio-web/batman.webp";
import batmanSm from "@/assets/portfolio-web/batman-sm.webp";
import kitten from "@/assets/portfolio-web/kitten.webp";
import kittenSm from "@/assets/portfolio-web/kitten-sm.webp";
import anime from "@/assets/portfolio-web/anime.webp";
import animeSm from "@/assets/portfolio-web/anime-sm.webp";
import turtle from "@/assets/portfolio-web/turtle.webp";
import turtleSm from "@/assets/portfolio-web/turtle-sm.webp";
import piece3957 from "@/assets/portfolio-web/piece-3957.webp";
import piece3957Sm from "@/assets/portfolio-web/piece-3957-sm.webp";
import piece3210 from "@/assets/portfolio-web/piece-3210.webp";
import piece3210Sm from "@/assets/portfolio-web/piece-3210-sm.webp";
import piece3769 from "@/assets/portfolio-web/piece-3769.webp";
import piece3769Sm from "@/assets/portfolio-web/piece-3769-sm.webp";

export interface Piece {
  title: string;
  /** Placement or state, shown beside the title. */
  tag: string;
  /** Full-size image (up to 1600px), used in the enlarged view. */
  src: string;
  /** Small image for the grid. */
  thumb: string;
  width: number;
  height: number;
  /** Large tile in the grid. Keep exactly two so the grid has no gaps. */
  featured?: boolean;
}

const piece = (
  title: string,
  tag: string,
  src: string,
  thumb: string,
  width: number,
  height: number,
  featured = false,
): Piece => ({ title, tag, src, thumb, width, height, featured });

/**
 * Portfolio, in display order. The web-sized images in assets/portfolio-web are
 * made from the originals in assets/portfolio. To add a piece, add both sizes
 * there and a line here.
 */
export const pieces: Piece[] = [
  piece("Anubis & Time", "Forearm", anubis, anubisSm, 1280, 1600, true),
  piece("Winged Heart", "Back", wings, wingsSm, 750, 753),
  piece("Lotus in Bloom", "Forearm", lotus, lotusSm, 1200, 1600),
  piece("Dark Knight", "Chest", batman, batmanSm, 750, 742),
  piece("Kitten", "Leg", kitten, kittenSm, 739, 1600),
  piece("Anime Spirit", "Thigh", anime, animeSm, 750, 741),
  piece("Hero in Half-Shell", "Wrist", turtle, turtleSm, 750, 496),
  piece("Fox Mask", "Fresh", piece3957, piece3957Sm, 1200, 1600, true),
  piece("Cat & Blossoms", "In Progress", piece3210, piece3210Sm, 1200, 1600),
  piece("Desert Visitor", "Healed", piece3769, piece3769Sm, 1200, 1600),
];
