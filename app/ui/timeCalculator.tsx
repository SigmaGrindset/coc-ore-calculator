import Image from "next/image"
import { upgradeCosts, oreLeagues, oreWarAttack } from "../lib/data"

const TimeCalculator = ({ settings, currentEquipments }: any) => {


  function calculateAmount(currentOres: any, equipments: [{ level: number, maxLevel: number, minLevel: number, name: string }]) {
    let shinyAmount = 0
    let glowyAmount = 0
    let starryAmount = 0

    equipments.forEach(equipment => {
      let levelsTable;
      if (equipment.maxLevel === 27) {
        levelsTable = upgradeCosts.epic
      } else {
        levelsTable = upgradeCosts.common
      }
      for (let currentLevel = equipment.minLevel + 1; currentLevel <= equipment.level; currentLevel++) {
        shinyAmount += levelsTable[currentLevel - 2].shiny
        glowyAmount += levelsTable[currentLevel - 2].glowy
        starryAmount += levelsTable[currentLevel - 2].starry
      }
    })

    shinyAmount = shinyAmount - currentOres.shiny < 0 ? 0 : shinyAmount - currentOres.shiny
    glowyAmount = glowyAmount - currentOres.glowy < 0 ? 0 : glowyAmount - currentOres.glowy
    starryAmount = starryAmount - currentOres.starry < 0 ? 0 : starryAmount - currentOres.starry

    return { shinyAmount, glowyAmount, starryAmount }
  }


  function calculateDaily(settings: any) {
    // 5 star bonus
    let shinyDaily: number = oreLeagues[settings.league].shiny
    let glowyDaily: number = oreLeagues[settings.league].glowy
    let starryDaily = 0

    // raid shop
    shinyDaily += 500 * settings.raidShop.shiny / 7
    glowyDaily += (50 * settings.raidShop.glowy + 10) / 7
    starryDaily += 5 * settings.raidShop.starry / 7

    // war
    const defeatPercentWar = (1 - settings.war.winPercent / 100)
    shinyDaily += (oreWarAttack[settings.townHallLevel - 1].shiny * settings.war.timesMonthly * 2 * (1 * (settings.war.winPercent / 100) + 0.5 * defeatPercentWar)) / 30
    glowyDaily += (oreWarAttack[settings.townHallLevel - 1].glowy * settings.war.timesMonthly * 2 * (1 * (settings.war.winPercent / 100) + 0.5 * defeatPercentWar)) / 30
    starryDaily += (oreWarAttack[settings.townHallLevel - 1].starry * settings.war.timesMonthly * 2 * (1 * (settings.war.winPercent / 100) + 0.5 * defeatPercentWar)) / 30

    // warLeague
    shinyDaily += (oreWarAttack[settings.townHallLevel - 1].shiny * settings.warLeague.attacks * (1 * settings.warLeague.winPercent / 100 + 0.5 * (1 - settings.warLeague.winPercent / 100))) / 30
    glowyDaily += (oreWarAttack[settings.townHallLevel - 1].glowy * settings.warLeague.attacks * (1 * settings.warLeague.winPercent / 100 + 0.5 * (1 - settings.warLeague.winPercent / 100))) / 30
    starryDaily += (oreWarAttack[settings.townHallLevel - 1].starry * settings.warLeague.attacks * (1 * settings.warLeague.winPercent / 100 + 0.5 * (1 - settings.warLeague.winPercent / 100))) / 30

    // event
    shinyDaily += (5000 + settings.event.shiny * 350) / 60
    glowyDaily += (400 + settings.event.glowy * 60 + (settings.event.eventPass ? 600 : 0)) / 60
    starryDaily += (settings.event.starry * 10 + (settings.event.eventPass ? 80 : 0)) / 60
    return { shinyDaily, glowyDaily, starryDaily }
  }

  function calculateTime(oreAmount, oreDaily) {
    let days = Math.ceil(oreAmount / oreDaily)
    const months = Math.floor(days / 30)
    days = days - months * 30
    return { days, months }
  }

  function timeToString(oreDays, oreMonths) {
    if (isNaN(oreDays) || isNaN(oreMonths)) {
      return "never"
    }
    let string = oreMonths === 0 ? "" : `${oreMonths}m `
    string = string.concat(`${oreDays}d`)
    return string
  }

  function getOreTime(oreAmount, oreDaily) {
    const { days, months } = calculateTime(oreAmount, oreDaily)
    const string = timeToString(days, months)
    return string
  }



  const { shinyAmount: shinyAmount, glowyAmount, starryAmount } = calculateAmount(settings.currentOres, currentEquipments)
  const { shinyDaily, glowyDaily, starryDaily } = calculateDaily(settings)
  const shinyTime = getOreTime(shinyAmount, shinyDaily)
  const glowyTime = getOreTime(glowyAmount, glowyDaily)
  const starryTime = getOreTime(starryAmount, starryDaily)

  return (
    <div className="mb-100 rounded-md bg-input-bg px-6 py-4">
      <h1 className="font-bold mb-8">Time to max</h1>

      <div className="flex justify-between flex-wrap gap-y-6">

        <div className="flex items-center">
          <Image src="/ores/Shiny_Ore.png" width={48} height={48} alt={"Shiny ore"}></Image>
          <div className="ml-4">
            <div className="font-medium text-lg">{shinyAmount} ores</div>
            <div className="font-medium text-lg">{shinyTime}</div>
          </div>
        </div>
        <div className="flex items-center">
          <Image src="/ores/Glowy_Ore.png" width={48} height={48} alt={"Glowy ore"}></Image>
          <div className="ml-4">
            <div className="font-medium text-lg">{glowyAmount} ores</div>
            <div className="font-medium text-lg">{glowyTime}</div>
          </div>
        </div>
        <div className="flex items-center">
          <Image src="/ores/Starry_Ore.png" width={48} height={48} alt={"Starry ore"}></Image>
          <div className="ml-4">
            <div className="font-medium text-lg">{starryAmount} ores</div>
            <div className="font-medium text-lg">{starryTime}</div>
          </div>
        </div>
      </div>


    </div>
  );
}

export default TimeCalculator;
