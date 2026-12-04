import { PieChart, Pie, Tooltip, Legend } from "recharts";
import { TimelineContext } from "../../context/TimelineContext";
import { useContext } from "react";

function Stats() {
  const { timeline } = useContext(TimelineContext);
  const callCount = timeline.filter((entry) => entry.type === "Call");
  const textCount = timeline.filter((entry) => entry.type === "Text");
  const videoCount = timeline.filter((entry) => entry.type === "Video");

  const data = [
    { name: "Text", value: callCount.length, fill: "#7E35E1" },
    { name: "Call", value: textCount.length, fill: "#244D3F" },
    { name: "Video", value: videoCount.length, fill: "#37A163" },
  ];
  return (
    <div className="my-20 max-w-278 mx-auto space-y-6 px-4">
      <h2 className="text-[#1F2937] text-3xl md:text-5xl font-bold">
        Friendship Analytics
      </h2>
      <div className="bg-white rounded-lg p-8 space-y-6 shadow-[0_1px_6px_0_rgba(0,0,0,0.08)]">
        <h4 className="text-xl text-[#244D3F] font-medium">
          By Interaction Type
        </h4>
        <div className="flex justify-center items-center">
          <PieChart
            style={{
              width: "100%",
              maxWidth: "340px",
              maxHeight: "300px",
              aspectRatio: 1,
            }}
            responsive
          >
            <Pie
              data={data}
              innerRadius="75%"
              outerRadius="100%"
              // Corner radius is the rounded edge of each pie slice
              cornerRadius="5%"
              fill="#8884d8"
              // padding angle is the gap between each pie slice
              paddingAngle={5}
              dataKey="value"
              isAnimationActive={true}
            />
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
}

export default Stats;
