import {
  language,
  technologiesBack,
  technologiesFront,
  technologiesTools,
} from "@/utils/data";
import Technology from "./Technology";

const TechnologyWrapper = () => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">MES TECHNOLOGIES</h2>
      <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 gap-4">
        <Technology techno={language} title="LANGUAGES" />
        <Technology techno={technologiesFront} title="FRONT-END" />
        <Technology techno={technologiesBack} title="BACK-END" />
        <Technology techno={technologiesTools} title="Outils" />
      </div>
    </div>
  );
};

export default TechnologyWrapper;
