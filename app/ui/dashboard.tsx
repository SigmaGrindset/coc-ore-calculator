"use client"
import { useState } from "react";
import Settings from "./settings/settings";
import Equipments from "./equipments/equipments";
import TimeCalculator from "./timeCalculator";
import { allHeroEquipments } from "../lib/data";




const Dashboard = ({ data }) => {

  const [settings, setSettings] = useState({
    townHallLevel: data.townHallLevel,
    currentOres: { shiny: 0, glowy: 0, starry: 0 },
    league: data.league.name.split(" League").join(""),
    raidShop: { shiny: 0, glowy: 0, starry: 0 },
    war: { timesMonthly: 0, winPercent: 0 },
    warLeague: { attacks: 0, winPercent: 0 },
    event: { eventPass: false, shiny: 0, glowy: 0, starry: 0 }
  })


  // equipment koje user ima upgradeano u cocu
  const baseEquipments = JSON.parse(JSON.stringify(data.heroEquipment))

  Object.keys(allHeroEquipments).forEach(heroName => {
    allHeroEquipments[heroName].forEach(heroEquipment => {
      const index = baseEquipments.findIndex(currentEq => currentEq.name === heroEquipment.name)
      if (index === -1) {
        baseEquipments.push({ name: heroEquipment.name, maxLevel: heroEquipment.maxLevel, level: 1, minLevel: 1 })
      } else {
        baseEquipments[index].minLevel = baseEquipments[index].level
      }
    })
  })

  const [currentEquipments, setCurrentEquipments] = useState(baseEquipments)




  return (
    <div className="text-text-white">
      <h1 className="text-2xl text-text-white font-medium mb-12">{data.name}</h1>
      <TimeCalculator settings={settings} currentEquipments={currentEquipments}></TimeCalculator>
      <Settings settings={settings} setSettings={setSettings}></Settings>
      <Equipments
        currentEquipments={currentEquipments}
        setCurrentEquipments={setCurrentEquipments}
      ></Equipments>

    </div>

  );
}

export default Dashboard;
