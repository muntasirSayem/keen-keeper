import { useState, useContext } from "react";
import { TimelineContext } from "../../context/TimelineContext";

const Timeline = () => {
  const { timeline } = useContext(TimelineContext);
  const [filter, setFilter] = useState("Filter");

  const filteredTimeline =
    filter === "Filter"
      ? timeline
      : timeline.filter((entry) => entry.type === filter);

  return (
    <div className="max-w-278 mx-auto px-4 py-10">
      <div className="gap-4 mb-8">
        <h1 className="text-3xl font-bold mb-6">Timeline</h1>

        <select
          className="select select-bordered bg-transparent"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option className="bg-white" value="Filter">
            Filter timeline
          </option>
          <option className="bg-white" value="Call">
            Call
          </option>
          <option className="bg-white" value="Text">
            Text
          </option>
          <option className="bg-white" value="Video">
            Video
          </option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredTimeline.length === 0 ? (
          <p className="text-center py-10 text-gray-500">
            No activities found.
          </p>
        ) : (
          filteredTimeline.map((entry) => (
            <div
              key={entry.id}
              className="card bg-base-100 shadow-sm border border-base-300"
            >
              <div className="card-body flex-row items-center gap-4">
                <div className="text-2xl">
                  {entry.type === "Call" && "📞"}
                  {entry.type === "Text" && "💬"}
                  {entry.type === "Video" && "📹"}
                </div>

                <div>
                  <h2 className="font-medium text-xl text-[#244D3F]">
                    {entry.type}
                    <span className="text-[#64748B] text-lg">
                      {" "}
                      with {entry.name}
                    </span>
                  </h2>
                  <p className="text-sm text-gray-500">
                    {new Date(entry.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Timeline;
