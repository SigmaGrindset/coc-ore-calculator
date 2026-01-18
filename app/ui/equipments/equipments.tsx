import { allHeroEquipments, getImagePath } from "@/app/lib/data";
import Image from "next/image";
import EquipmentConfigurator from "./equipmentConfigurator";

const Equipments = ({ currentEquipments, setCurrentEquipments }) => {
  return (
    <div className="mb-8">

      {Object.keys(allHeroEquipments).map(heroName => {
        return (
          <div key={heroName} className="mb-4">
            <div className="flex items-center gap-4 mb-2">
              <Image src={getImagePath("hero", heroName)} width={50} height={50} alt={`Image of ${heroName}`}></Image>
              <h1 className="text-xl font-medium">{heroName}</h1>

            </div>

            <div className="pl-4">
              {
                allHeroEquipments[heroName].map(heroEquipment => {
                  const equipment = currentEquipments.find(current => current.name === heroEquipment.name)
                  return (
                    <div key={equipment.name}>
                      <EquipmentConfigurator equipment={equipment} currentEquipments={currentEquipments} setCurrentEquipments={setCurrentEquipments}></EquipmentConfigurator>
                    </div>
                  )
                })
              }
            </div>
          </div>
        )
      })}
    </div>
  );
}

export default Equipments;
