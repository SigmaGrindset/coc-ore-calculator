import SettingsCard from "./settingsCard";
import Image from "next/image";
import OreItem from "./oreItem";

const RaidShopCard = ({ settings, setSettings }) => {
  // raidShop: { shiny: 0, glowy: 0, starry: 0 },

  function updateOfferCountFactory(oreName) {
    if (oreName === "Shiny") {
      return function (increment: Number) {
        const copy = JSON.parse(JSON.stringify(settings))
        copy.raidShop.shiny += increment
        setSettings(copy)
      }
    }
    else if (oreName === "Glowy") {
      return function (increment: Number) {
        const copy = JSON.parse(JSON.stringify(settings))
        copy.raidShop.glowy += increment
        setSettings(copy)
      }
    }
    else if (oreName === "Starry") {
      return function (increment: Number) {
        const copy = JSON.parse(JSON.stringify(settings))
        copy.raidShop.starry += increment
        setSettings(copy)
      }
    }
  }

  return (
    <SettingsCard heading="Raid Shop">
      <OreItem oreName={"Shiny Ore"} imageName="Shiny_Ore.png" updateOfferCount={updateOfferCountFactory("Shiny")} ></OreItem>
      <OreItem oreName={"Glowy Ore"} imageName="Glowy_Ore.png" updateOfferCount={updateOfferCountFactory("Glowy")}></OreItem>
      <OreItem oreName={"Starry Ore"} imageName="Starry_Ore.png" updateOfferCount={updateOfferCountFactory("Starry")}></OreItem>
    </SettingsCard>
  );
}

export default RaidShopCard;
