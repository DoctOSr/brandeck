import { MarkdownWithIcons } from "../MarkdownWithIcons";
import { CardProps } from "../parse";

export default function Event({ data }: CardProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="bg-orange-400 text-center w-full p-1">EVENT!</div>
      <div className="bg-orange-300 text-center w-full p-2">{data.name}</div>
      <div className="text-sm p-1">
        <MarkdownWithIcons content={data.text} />
      </div>
    </div>
  );
}
