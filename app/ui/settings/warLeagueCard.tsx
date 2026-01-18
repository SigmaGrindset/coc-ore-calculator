import SettingsCard from "./settingsCard";

const WarLeagueCard = ({ settings, setSettings }) => {

  const onChange = (e) => {
    const attribute = e.target.getAttribute("id")
    const copy = JSON.parse(JSON.stringify(settings))
    if (attribute === "attacks") {
      copy.warLeague.attacks = e.target.value
    } else {
      copy.warLeague.winPercent = e.target.value
    }
    setSettings(copy)
  }

  return (
    <SettingsCard heading="War League">
      <div className="mb-2">
        <label htmlFor="attacks" className="mr-4">Number of attacks:</label>
        <input onChange={onChange} type="number" id="attacks" className="border-1 px-1 py-0.5" defaultValue={settings.warLeague.attacks} max={7} min={0} />
      </div>
      <div>
        <label htmlFor="winPercent" className="mr-4">War win percentage: </label>
        <input onChange={onChange} type="number" id="winPercent" className="border-1 px-1 py-0.5" defaultValue={settings.warLeague.winPercent} max={100} min={0} step={5} />
      </div>
    </SettingsCard>

  );
}

export default WarLeagueCard;
