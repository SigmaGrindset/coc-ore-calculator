import Drawer from "../drawer";
import LeagueCard from "./leagueCard";
import RaidShopCard from "./raidShopCard";
import WarCard from "./warCard";
import WarLeagueCard from "./warLeagueCard";
import CurrentOresCard from "./currentOresCard";
import EventCard from "./eventCard";

const Settings = ({ settings, setSettings }) => {


  return (
    <div className="bg-input-bg rounded-md mb-8 max-w-7xl">
      <Drawer title="Settings">
        <CurrentOresCard settings={settings} setSettings={setSettings}></CurrentOresCard>
        <LeagueCard settings={settings} setSettings={setSettings}></LeagueCard>
        <RaidShopCard settings={settings} setSettings={setSettings}></RaidShopCard>
        <WarCard settings={settings} setSettings={setSettings}></WarCard>
        <WarLeagueCard settings={settings} setSettings={setSettings}></WarLeagueCard>
        <EventCard settings={settings} setSettings={setSettings}></EventCard>

      </Drawer>
    </div>


  );
}

export default Settings;
