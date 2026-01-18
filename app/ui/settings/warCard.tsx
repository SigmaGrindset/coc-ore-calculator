import SettingsCard from "./settingsCard";

const WarCard = ({ settings, setSettings }) => {

  const onChange = (e) => {
    const attribute = e.target.getAttribute("id")
    const copy = JSON.parse(JSON.stringify(settings))
    if (attribute === "timesMonthly") {
      copy.war.timesMonthly = e.target.value
    } else {
      copy.war.winPercent = e.target.value
    }
    setSettings(copy)
  }

  return (
    <SettingsCard heading="Classic War">
      <div className="mb-2">
        <label htmlFor="timesMonthly" className="mr-4">Number of wars per month:</label>
        <input onChange={onChange} type="number" id="timesMonthly" className="border-1 px-1 py-0.5" defaultValue={settings.war.timesMonthly} max={16} min={0} />
      </div>
      <div>
        <label htmlFor="winPercent" className="mr-4">War win percentage: </label>
        <input onChange={onChange} type="number" id="winPercent" className="border-1 px-1 py-0.5" defaultValue={settings.war.winPercent} max={100} min={0} step={10} />
      </div>
    </SettingsCard>

  );
}

export default WarCard;
