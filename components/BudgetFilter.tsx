"use client";

import React, { useEffect, useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

interface Props {
  min: number;
  max: number;
  value: [number, number];
  onChange: (values: [number, number]) => void;
}

export default function BudgetFilter({ min, max, value, onChange }: Props) {
  const [range, setRange] = useState<[number, number]>(value);

  // Sync with parent changes
  useEffect(() => {
    setRange(value);
  }, [value]);

  const handleChange = (newRange: [number, number]) => {
    setRange(newRange);
    onChange(newRange);
  };

  return (
    <div
      className="p-4 bg-white rounded-xl w-64 sticky top-4"
      style={{ zIndex: 50 }}
    >
      <h3 className="font-bold text-gray-900 mb-4">Budget</h3>

      <Slider
        range
        min={min}
        max={max}
        step={1000}
        value={range}
        onChange={(val) => handleChange(val as [number, number])}
        allowCross={false}
        trackStyle={[{ backgroundColor: "#BE890E", height: 4 }]}
        railStyle={{ backgroundColor: "#D1C9B8", height: 4 }}
        handleStyle={[
          {
            backgroundColor: "#BE890E",
            borderColor: "#BE890E",
            width: 18,
            height: 18,
            marginTop: -7,
          },
          {
            backgroundColor: "#BE890E",
            borderColor: "#BE890E",
            width: 18,
            height: 18,
            marginTop: -7,
          },
        ]}
      />

      <div className="flex justify-between mt-3 text-sm font-medium text-[#BE890E]">
        <span>Rs {range[0].toLocaleString()}</span>
        <span>Rs {range[1].toLocaleString()}</span>
      </div>
    </div>
  );
}
