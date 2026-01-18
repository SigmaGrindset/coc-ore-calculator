import Image from "next/image";
import { getImagePath } from "@/app/lib/data";

const EquipmentConfigurator = ({ equipment, currentEquipments, setCurrentEquipments }) => {


  return (
    <>
      <div className="flex gap-4 items-center bg-input-bg hover:bg-input-bg-focus hover:cursor-pointer px-2 py-1 mb-1 rounded-md">
        <Image
          src={getImagePath("equipment", equipment.name)}
          width={32}
          height={32}
          alt={`image of ${equipment.name} equipment`}
        ></Image>
        <h1 className="">{equipment.name}</h1>

        <input
          type="number"
          min={equipment.minLevel}
          max={equipment.maxLevel}
          defaultValue={equipment.level}
          className={
            `border-1 px-1 py-0.5 font-medium
            ${equipment.minLevel !== equipment.level ? "text-green-400" : ""}
            ${equipment.minLevel === equipment.maxLevel ? "text-yellow-300" : ""}

            `}
          onChange={(e) => {
            const copy = JSON.parse(JSON.stringify(currentEquipments))
            const index = copy.findIndex(current => current.name === equipment.name)
            copy[index].level = Number(e.target.value)
            setCurrentEquipments(copy)
          }}
        />
      </div>
    </>
  );
}

export default EquipmentConfigurator;
