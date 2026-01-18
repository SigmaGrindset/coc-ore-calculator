"use client"

import SettingsCard from "./settingsCard";
import { useState, useEffect, useRef } from "react";

type oreTypes = "shiny" | "glowy" | "starry"

const EventCard = ({ settings, setSettings }) => {
  // free pass : 3750
  // event pass : 3750 + 5500 = 9250
  const oreCosts = {
    shiny: 325,
    glowy: 280,
    starry: 320
  }

  const [availableMedals, setAvailableMedals] = useState(3750)
  const availableMedalsRef = useRef(null)
  const [epicEq, setEpicEq] = useState(false)

  useEffect(() => {
    if (availableMedals < 0) {
      availableMedalsRef.current.classList.add("text-red-500")
      availableMedalsRef.current.classList.remove("text-green-500")
    } else {
      availableMedalsRef.current.classList.add("text-green-500")
      availableMedalsRef.current.classList.remove("text-red-500")
    }
  }, [availableMedals])

  function getPrevOffers(oreType) {
    let prevOffers: number;
    switch (oreType) {
      case "shiny":
        prevOffers = settings.event.shiny
        break
      case "glowy":
        prevOffers = settings.event.glowy
        break
      default:
        prevOffers = settings.event.starry
        break
    }
    return prevOffers
  }

  const onChangeFactory = (oreType: oreTypes) => {

    return function (e) {
      const prevOffers = getPrevOffers(oreType)
      const offerChange = Number(e.target.value) - prevOffers
      const medalsCostChange = offerChange * oreCosts[oreType]

      const copy = JSON.parse(JSON.stringify(settings))
      copy.event[oreType] = e.target.value
      setSettings(copy)

      setAvailableMedals(availableMedals - medalsCostChange)
    }

  }



  return (
    <SettingsCard heading="Event">
      <div className="mb-4">
        <label htmlFor="eventPass" className="mr-4">Do you buy the event pass: </label>
        <select
          name="eventPass"
          id="eventPass"
          className="border-1 px-1 py-0.5"
          value={settings.event.eventPass}
          onChange={(e) => {
            const copy = JSON.parse(JSON.stringify(settings))
            if (e.target.value === "true") {
              copy.event.eventPass = true
              setAvailableMedals(availableMedals + 5500)
            } else {
              copy.event.eventPass = false
              setAvailableMedals(availableMedals - 5500)
            }
            setSettings(copy)
          }}
        >
          <option className="text-black" value="false">No</option>
          <option className="text-black" value="true">Yes</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="epicEq" className="mr-4">Do you buy the epic equipment: </label>
        <select
          name="epicEq"
          id="epicEq"
          className="border-1 px-1 py-0.5"
          value={epicEq.toString()}
          onChange={(e) => {
            if (e.target.value === "true") {
              setAvailableMedals(availableMedals - 3100)
              setEpicEq(true)
            } else {
              setEpicEq(false)
              setAvailableMedals(availableMedals + 3100)
            }
          }}
        >
          <option className="text-black" value="false">No</option>
          <option className="text-black" value="true">Yes</option>
        </select>
      </div>

      <div className="mb-2">
        <label htmlFor="shiny" className="mr-4">Shiny offers:</label>
        <input onChange={onChangeFactory("shiny")} type="number" id="shiny" className="border-1 px-1 py-0.5" defaultValue={settings.event.shiny} min={0} max={40} />
      </div>
      <div className="mb-2">
        <label htmlFor="glowy" className="mr-4">Glowy offers:</label>
        <input onChange={onChangeFactory("glowy")} type="number" id="glowy" className="border-1 px-1 py-0.5" defaultValue={settings.event.glowy} min={0} max={10} />
      </div>
      <div className="mb-4">
        <label htmlFor="starry" className="mr-4">Starry offers:</label>
        <input onChange={onChangeFactory("starry")} type="number" id="starry" className="border-1 px-1 py-0.5" defaultValue={settings.event.starry} min={0} max={8} />
      </div>
      <div className="text-md">Available medals: <span className="font-bold" ref={availableMedalsRef}>{availableMedals}</span></div>



    </SettingsCard>
  );
}

export default EventCard;
