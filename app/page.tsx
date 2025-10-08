"use client";

import React, { useState } from "react";
import {
  calculateArea,
  calculatewalls,
  shallowArea,
  deepestArea,
  tileArea,
  TotalSurfaceArea,
  NumberofTiles,
  subtotalmargin,
  CopePieces,
  calculateWaterlineArea,
} from "./helper";
import { setServers } from "dns";

const page = () => {
  const [length, setLength] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [margin, setMargin] = useState<number>(0);
  const [averagedepth, setAveragedepth] = useState<number>(0);
  const [shallowdepth, setShallowdepth] = useState<number>(0);
  const [deepestdepth, setDeepestdepth] = useState<number>(0);
  const [area, setArea] = useState<number>(0);
  const [walls, setwalls] = useState<number>(0);
  const [shallowarea, setshallowArea] = useState<number>(0);
  const [deepestarea, setdeepestarea] = useState<number>(0);
  const [tilearea, settilearea] = useState<number>(0);
  const [tilesnumber, settilesnumber] = useState<number>(0);
  const [value, setValue] = useState<string>("");
  const [totalsurfacearea, setTotalsurfacearea] = useState<number>(0);
  const [tilemargin, setTilemargin] = useState<number>(0);
  const [amount, setAmount] = useState<number>(0);
  const [bandlength, setbandLength] = useState<number>(0);
  const [bandWidth, setbandWidth] = useState<number>(0);
  const [copingtilelength, setCopingTileLength] = useState<number>(0);
  const [waterlineheight, setWaterlineHeight] = useState<number>(0);
  const [waterline_m2, setWaterline_m2] = useState<number>(0);
  const [coping_lm, setCoping_lm] = useState<number>(0);
  const [coping_pieces, setCoping_pieces] = useState<number>(0);
  // const[totalarea, setTotalArea] = useState<number>(0);

  const handleselect = (e: any) => {
    const selectedValue = e.target.value;
    setValue(selectedValue);
    if (selectedValue) {
      const [length, width] = selectedValue.split(",").map(Number);
      const areaoftile = tileArea(length, width);
      settilearea(areaoftile);
    }
  };
   const handlecoping = (e: any) => {
    const selectedValue = e.target.value;
    setValue(selectedValue);
    console.log(selectedValue);
    if (selectedValue) {
      const lengthofcoping = Number(selectedValue);

      setCopingTileLength(lengthofcoping);
    }
  };

  const handleCalculate = () => {
    const Area = calculateArea(length, width);
    const longwalls = calculatewalls(length, averagedepth);
    const shallow = shallowArea(width, shallowdepth);
    const deepest = deepestArea(width, deepestdepth);
    const copingResults = CopePieces(length, width, copingtilelength);
    const waterlineArea = calculateWaterlineArea(
      length,
      width,
      waterlineheight
    );

    console.log(copingResults);
    const surfacearea = TotalSurfaceArea(
      Area,
      longwalls,
      shallow,
      deepest,
      waterlineArea
    );
    // const addedarea = TotalSurfaceAreawithcope(surfacearea, copearea)
    // const tilenumber = NumberofTiles(waterlineArea, tilearea);

    const tilenumber = NumberofTiles(surfacearea, tilearea);
    const tilewithmargin = subtotalmargin(tilenumber, margin);
    // const pricing = price(tilewithmargin, amount);
    setArea(Area);
    setwalls(longwalls);
    setshallowArea(shallow);
    setdeepestarea(deepest);
    setTotalsurfacearea(surfacearea);
    settilesnumber(tilenumber);
    setTilemargin(tilewithmargin);
    setCoping_lm(copingResults.lm);
    setCoping_pieces(copingResults.pieces);
    setWaterline_m2(waterlineArea);

    // setTotalArea(addedarea)
    // setpricetile(pricing);
    console.log(settilesnumber);
  };

  const options = [
    {
      label: "Select tile size",
      value: "tiles",
    },
    {
      label: "300*300 mm",
      value: "300,300",
    },
    {
      label: "2000*1000 mm",
      value: "2000,1000",
    },
    {
      label: "2000*2000 mm",
      value: "2000,2000",
    },
    {
      label: "1000*1000 mm",
      value: "1000,1000",
    },
    {
      label: "1200*1200 mm",
      value: "1200,1200",
    },
    {
      label: "145*600 mm",
      value: "145,600",
    },
    {
      label: "195*1200 mm",
      value: "195,1200",
    },
  ];

  const copingtiles=[
    {
      
      label: "600 mm",
      value: "600",
    },
    {
      label: "1200 mm",
      value: "1200",
    },
    {
      label: "1400mm",
      value: "1400",
    },
    
  ]

  return (
    <div className="min-h-screen bg-white flex justify-around ">
      <div className="mt-2 p-6 w-fit">
        <div className="text-3xl text-gray-600 font-bold p-6 text-center">
          Swimming Pool Calculator
        </div>
        <div className="max-w-lg mx-auto text-red-600 text-medium mb-6 ml-3">
          Note: This calculator is for estimation purposes only and assumes a
          basic rectangular pool without stairs or complex shapes. For pools
          with stairs, curves, or other unique features, additional measurements
          and calculations may be required. Always allow extra margin for cuts,
          waste, and unforeseen variations.
        </div>

        <div className="flex flex-col ">
          <span className="text-md text-amber-700 font-light text-light">
            Select Size of Tiles
          </span>

          <div className="bg-amber-700 w-full mb-6 rounded-md ">
            <select
              name="Select size"
              onChange={handleselect}
              value={value}
              className="p-3 text-gray-200 w-[98%] outline-none "
            >
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex justify-around space-x-4 ">
          <div className="flex flex-col justify-center mb-5">
            <span className="text-md text-amber-700 font-light">
              Length (m)
            </span>
            <input
              type="number"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              placeholder="Enter the length"
              className="text-black w-48 p-3 outline-solid rounded-sm"
              required
            />
          </div>
          <div className="flex flex-col justify-center mb-5">
            <span className="text-md text-amber-700 font-light">Width (m)</span>
            <input
              type="number"
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              placeholder="Enter the width"
              className="text-black w-48 p-3 outline-solid rounded-sm"
              required
            />
          </div>
        </div>
        <div className="flex justify-around space-x-4 ">
          <div className="flex flex-col justify-center mb-5">
            <span className="text-md text-amber-700 font-light">
              Max Depth (m)
            </span>
            <input
              type="number"
              value={deepestdepth}
              onChange={(e) => setDeepestdepth(Number(e.target.value))}
              placeholder="Enter max depth"
              className="text-black w-48 p-3 outline-solid rounded-sm"
              required
            />
          </div>
          <div className="flex flex-col justify-center mb-5">
            <span className="text-md text-amber-700 font-light">
              Min Depth (m)
            </span>
            <input
              type="number"
              value={shallowdepth}
              onChange={(e) => setShallowdepth(Number(e.target.value))}
              placeholder="Enter min depth"
              className="text-black w-48 p-3 outline-solid rounded-sm"
              required
            />
          </div>
        </div>
        <div className="flex justify-around space-x-4 ">
          <div className="flex flex-col justify-center mb-5">
            <span className="text-md text-amber-700 font-light">
              Average Depth (m)
            </span>
            <input
              type="number"
              value={averagedepth}
              onChange={(e) => setAveragedepth(Number(e.target.value))}
              placeholder="Enter average depth"
              className="text-black w-48 p-3 outline-solid rounded-sm"
              required
            />
          </div>
          <div className="flex flex-col justify-center mb-5">
            <span className="text-md text-amber-700 font-light">Margin %</span>
            <input
              type="number"
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              placeholder="Enter margin"
              className="text-black w-48 p-3 outline-solid rounded-sm"
            />
          </div>
        </div>

        {/* <div className="flex flex-col justify-start mb-5 ml-7">
            <span className="text-md text-amber-700 font-light">
              Width of coping (m)
            </span>
            <input
              type="number"
              value={bandWidth}
              onChange={(e) => setbandWidth(Number(e.target.value))}
              placeholder="Enter margin"
              className="text-black w-48 p-3 outline-solid rounded-sm"
            />
        </div> */}
         <div className="flex justify-around space-x-4 ">

        <div className="flex flex-col justify-start mb-5">
          <span className="text-md text-amber-700 font-light">
            Length of coping Tiles (m)
          </span>
<div className="">

           <select
              name="Select size"
              onChange={handlecoping}
              value={value}
              className="p-3 text-black w-full outline-black outline-solid outline-[1.5px] rounded-md "
            >
                <option value="" disabled>
    Select tile length
  </option>
              {copingtiles.map((tiles) => (
                <option key={tiles.value} value={tiles.value}>
                  {tiles.label}
                </option>
              ))}
            </select>
            </div>
          {/* <input
            type="number"
            value={copingtilelength}
            onChange={(e) => setCopingTileLength(Number(e.target.value))}
            placeholder="Enter Coping tile Length"
            className="text-black w-48 p-3 outline-solid rounded-sm"
          /> */}
        </div>
        <div className="flex flex-col justify-center mb-5">
          <span className="text-md text-amber-700 font-light">
            Waterline Tile Height (m)
          </span>
          <input
            type="number"
            value={waterlineheight}
            onChange={(e) => setWaterlineHeight(Number(e.target.value))}
            placeholder="Enter height"
            className="text-black w-48 p-3 outline-solid rounded-sm"
          />
        </div>
        </div>
        <div className=" space-x-15  ">
          <button
            className="bg-black text-base text-white mb-5 p-3 w-full outline-solid rounded-md"
            onClick={handleCalculate}
          >
            Calculate
          </button>
        </div>
      </div>
      <div className="text-lg text-left text-black w-96 ml-[6rem] p-6 mt-[8rem] h-fit bg-gray-200 space-y-3 flex-col justify-center">
        <p>Calculated Area: {area} m²</p>
        <p>Long walls Area : {walls} m² </p>
        <p>Shallow walls Area : {shallowarea} m² </p>
        <p>Deepest wall Area : {deepestarea} m²</p>
        <p>Total surface Area : {totalsurfacearea} m²</p>

        {/* <p>Total surface Area : {totalarea} m²</p> */}

        <p>Tile Area: {tilearea} m²</p>
        <p className="border-t-2"></p>
        <p className="font-[550]">Number of tiles needed: {tilesnumber}</p>
        <p className="font-[550]">Number of tiles with margin: {tilemargin}</p>
        <p>
      <span className="font-medium">Coping Lineal Meters:</span> {coping_lm.toFixed(2)} LM
    </p>
    <p>
      <span className="font-medium">Coping Pieces Needed:</span> {coping_pieces} pieces
    </p>
    {/* Waterline results */}
    <p>
      <span className="font-medium">Waterline Mosaic Area:</span> {waterline_m2.toFixed(2)} m²
    </p>
        {/* <p className="font-[550]">Total amount: {pricetile}</p> */}
      </div>
    </div>
  );
};

export default page;
