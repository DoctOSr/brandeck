import { useMemo } from "react";
import { CardData } from "../parse";
import { factionColors } from "../colors";
import { CostBadge } from "../CostBadge";
import iconFor from "../icons";
import { MarkdownWithIcons } from "../MarkdownWithIcons";

const StatBadge = ({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) => {
  return (
    <div className={`h-12 w-14 border-2 border-${color} rounded-r-lg px-1`}>
      {value && (
        <>
          <div className="text-xs">{label}</div>
          <div className="pl-2">{value}</div>
        </>
      )}
    </div>
  );
};

export default function Power({ data }: { data: CardData }) {
  const myColor = useMemo(() => {
    return factionColors(data.faction);
  }, [data.faction]);

  const statClass = "";

  return (
    <div className="flex">
      <div className={`absolute left-0 top-[1%] w-[80%] px-1`}>{data.name}</div>
      <div className="absolute right-0 top-0">
        <CostBadge color={myColor.tw} cost={data.cost} />
      </div>

      <div className="absolute left-0 top-[20%] flex-col text-sm gap-x-4">
        <StatBadge label="Scare" color={myColor.tw} value={data.scare} />
        <StatBadge label="Move" color={myColor.tw} value={data.move} />
        <StatBadge label="Redraw" color={myColor.tw} value={data.redraw} />
      </div>

      <div className="absolute left-0 bottom-[10%] w-[90%] h-[15%] border-2 rounded-r-lg px-1 text-md">
        <MarkdownWithIcons content={data.text} />
      </div>

      <div className="absolute bottom-0 w-full h-[10%] border-solid border-2 bg-gray-200 flex text-lg">
        <div className="rounded-[50%] w-6 h-6 m-auto inline-flex items-center justify-center border-solid border-2 border-gray-500">
          {data.marketbox}
        </div>
      </div>
    </div>
  );
}
