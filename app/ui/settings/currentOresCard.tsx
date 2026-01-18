

import SettingsCard from "./settingsCard";

const CurrentOresCard = ({ settings, setSettings }) => {
  const onChange = (e) => {
    const attribute = e.target.getAttribute("id")
    const copy = JSON.parse(JSON.stringify(settings))
    if (attribute === "shiny") {
      copy.currentOres.shiny = e.target.value
    } else if (attribute === "glowy") {
      copy.currentOres.glowy = e.target.value
    } else {
      copy.currentOres.starry = e.target.value
    }
    setSettings(copy)
  }

  return (
    <SettingsCard heading="Current Ores">
      <div className="mb-2">
        <label htmlFor="shiny" className="mr-4">Shiny ore:</label>
        <input onChange={onChange} type="number" id="shiny" className="border-1 px-1 py-0.5" defaultValue={settings.currentOres.shiny} min={0} />
      </div>
      <div className="mb-2">
        <label htmlFor="glowy" className="mr-4">Glowy ore:</label>
        <input onChange={onChange} type="number" id="glowy" className="border-1 px-1 py-0.5" defaultValue={settings.currentOres.glowy} min={0} />
      </div>
      <div className="">
        <label htmlFor="starry" className="mr-4">Starry ore:</label>
        <input onChange={onChange} type="number" id="starry" className="border-1 px-1 py-0.5" defaultValue={settings.currentOres.starry} min={0} />
      </div>

    </SettingsCard>
  );
}

export default CurrentOresCard;
