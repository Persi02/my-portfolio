import React from "react";
import ScrollFadeIn from "../animation/ScrollFadeIn";
interface Techno {
  name: string;
  icon: string;
}
type Props = {
  techno: Techno[];
  title: string;
};
const Technology: React.FC<Props> = ({ techno, title }) => {
  return (
    <div>
      <h3 className="text-md font-bold uppercase text-neutral-500 dark:text-neutral-400 mb-3">
        {title}
      </h3>
      <div className="flex gap-2 flex-wrap">
        {techno.map((item, index) => (
          <ScrollFadeIn key={item.name} delay={Number(`0.${index}`)}>
            <div
              className={` px-2 py-1 rounded ${
                index === 0
                  ? "bg-orange-400"
                  : index === 1
                  ? "bg-green-400"
                  : index === 2
                  ? "bg-red-400"
                  : "bg-blue-400"
              }`}
            >
              {item.name}
            </div>
          </ScrollFadeIn>
        ))}
      </div>
    </div>
  );
};

export default Technology;
