import Image from "next/image";
const OreItem = ({ oreName, imageName, updateOfferCount }) => {

  const handleRadio = (e) => {
    if (e.target.checked) {
      updateOfferCount(1)
    } else {
      updateOfferCount(-1)
    }
  }

  return (
    <span className="flex gap-6 items-center mb-2">
      {oreName}
      <Image src={`/ores/${imageName}`} height={22} width={22} alt={`Picture of ${oreName}`}></Image>
      <input onChange={handleRadio} className="w-4 h-4 accent-green-400" type="checkbox" />
      <input onChange={handleRadio} className="w-4 h-4 accent-green-400" type="checkbox" />

    </span>
  );
}

export default OreItem;
