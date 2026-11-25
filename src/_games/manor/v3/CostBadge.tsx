export const CostBadge = ({ color, cost }: { color: string; cost: string }) => {
  return (
    <div
      className={`border-2 border-${color} border-solid rounded-[50%] h-8 w-8 items-center justify-center inline-flex text-2xl bg-white`}
    >
      {cost}
    </div>
  );
};
