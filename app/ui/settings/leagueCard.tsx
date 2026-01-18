import SettingsCard from "./settingsCard";
import { oreLeagues } from "@/app/lib/data";

const LeagueCard = ({ settings, setSettings }) => {
  const leagueTitles = Object.keys(oreLeagues)
  return (
    <>
      <SettingsCard heading="League">
        <select
          value={settings.league}
          name="league"
          id="league"
          className="border-1 px-1 py-0.5"
          onChange={(e) => {
            const settingsCopy = JSON.parse(JSON.stringify(settings))
            settingsCopy.league = e.target.value
            setSettings(settingsCopy)
          }}
        >
          {leagueTitles.map((leagueTitle) => {
            return (
              <option
                className="text-black"
                key={leagueTitle}
                value={leagueTitle}>
                {leagueTitle}
              </option>
            )
          })}
        </select>
      </SettingsCard>
    </>
  );
}

export default LeagueCard;
