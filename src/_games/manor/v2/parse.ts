import { CardRow } from "@/app/lib/CardRow";
import { parseSheet } from "@/app/lib/ParseSheet";
import { Filterable } from "@/app/lib/Filters";
import { GameVersion } from "@/app/lib/GameVersion";

export interface CardData extends CardRow, Filterable {
  name: string;
  type: string;
  subtype: string;
  cost: string;
  faction: string;
  text: string;
  gain: string;
  itembox: string;
  marketbox: string;
  points: string;
  mortals: string;
  chapter: string;
  jumpscare: string;
  art: string;
  idx: string;
}

export interface CardProps {
  data: CardData;
  gameVer: GameVersion;
}

export async function _parseSheet(csv: string) {
  let allFactioned: Set<string> = new Set();
  return parseSheet<CardData>(csv, (data: CardData) => {
    // Translate from reg link to direct link
    if (data.art.startsWith("http")) {
      data.art = data.art
        .replace(
          "https://drive.google.com/file",
          "https://lh3.googleusercontent.com",
        )
        .replace("/view?usp=drive_link", "");
    }
    // grab the special cases on the first pass
    if (data.faction == "ALL") allFactioned.add(data.idx);
    return data;
  }).then((cards) => {
    // for each card with ALL in the faction, we want to produce 4 new rows with faction set to B,C,R,M and remove the ALL
    return cards
      .filter((c) => !allFactioned.has(c.idx)) // remove the ALL rows
      .concat(
        // add 4 rows for each ALL row
        cards
          .filter((c) => allFactioned.has(c.idx))
          .flatMap((c) => {
            return [["B", "Baron"], ["C", "Countess"], ["R", "Regina"], ["M", "Michael"]].map(([f, g]) => {
              return { ...c, faction: f, name: `${g}'s ${c.name}` };
            });
          }),
      );
  });
}
