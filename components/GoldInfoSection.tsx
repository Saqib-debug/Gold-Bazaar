"use client";
import React from "react";
interface Props {
  formik: any;
}
export default function GoldInfoForm({ formik }: Props) {
  const cities = ["Karachi", "Lahore", "Islamabad", "Rawalpindi"];

  const karats = [
    { value: "16 Karat", label: "16 Karat Rs 325000" },
    { value: "17 Karat", label: "17 Karat Rs 345313" },
    { value: "18 Karat", label: "18 Karat Rs 365625" },
    { value: "19 Karat", label: "19 Karat Rs 385937" },
    { value: "20 Karat", label: "20 Karat Rs 406250" },
    { value: "21 Karat", label: "21 Karat Rs 426562" },
    { value: "22 Karat", label: "22 Karat Rs 446875" },
    { value: "23 Karat", label: "23 Karat Rs 467188" },
    { value: "24 Karat", label: "24 Karat Rs 487500" },
  ];

  const selectClass =
    "w-full border border-input bg-[#f2efe8] px-3 py-2 text-sm h-12 rounded-md ";

  return (
    <section className=" max-w-[920px] mt-[40px] mx-auto bg-[hsl(38,34%,95%)] p-6 rounded-2xl shadow-md border-[1px] border-[#C2B99F] relative">
      {/* Status dropdown at top-right */}
      <div className="absolute top-[20px] right-6">
        <select
          name="status"
          value={formik.values.status}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="border w-[180px] border-input bg-[#f2efe8] text-sm h-10 py-2 pl-3 pr-8 rounded-md cursor-pointer"
        >
          <option value="Active">Active</option>
          <option value="inActive">inActive</option>
        </select>
      </div>

      <h2 className="text-2xl">Gold Information</h2>
      <p className="text-xs text-[#424857cc]">
        All fields marked with * are mandatory
      </p>

      <div className="grid items-start mt-3 gap-4">
        {/* Title */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">
            Title <span className="text-red-500">*</span>
          </h4>
          <div className="flex flex-col gap-2 items-start">
            <input
              name="title"
              placeholder="Title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-input bg-[#f2efe8] px-3 py-2 text-sm h-12 rounded-md "
            />
          </div>
          {formik.touched.title && formik.errors.title && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.title}</p>
          )}
        </div>

        {/* City */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">
            City <span className="text-red-500">*</span>
          </h4>
          <div>
            <select
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={selectClass}
            >
              <option value="" disabled hidden>
                Select City
              </option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Option */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">
            Choose how to set the price
          </h4>
          <div>
            <select
              name="priceOption"
              value={formik.values.priceOption}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={selectClass}
            >
              <option value="manual">I will enter the price myself</option>
              <option value="auto">Get price automatically from market</option>
            </select>
          </div>
        </div>

        {/* Gold Karat */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">
            Gold Karat <span className="text-red-500">*</span>
          </h4>
          <div>
            <select
              name="karat"
              value={formik.values.karat}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={selectClass}
            >
              <option value="" disabled hidden>
                Select Karat
              </option>
              {karats.map((k) => (
                <option key={k.value} value={k.value}>
                  {k.label}
                </option>
              ))}
            </select>
          </div>
          {formik.touched.karat && formik.errors.karat && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.karat}</p>
          )}
        </div>

        {/* Weight */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">
            Weight <span className="text-red-500">*</span> (Grams)
          </h4>
          <div>
            <input
              name="weight"
              placeholder="e.g., 12.5"
              value={formik.values.weight}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-input bg-[#f2efe8] px-3 py-2 text-sm h-12 rounded-md "
            />
          </div>
          {formik.touched.weight && formik.errors.weight && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.weight}</p>
          )}
        </div>

        {/* Price */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">
            Price <span className="text-red-500">*</span> (Rs.)
          </h4>
          <div>
            <input
              name="price"
              placeholder=" "
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-input bg-[#f2efe8] px-3 py-2 text-lg h-12 rounded-md "
            />
          </div>
          {formik.touched.price && formik.errors.price && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.price}</p>
          )}
        </div>

        {/* Description */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">Ad Description</h4>
          <div className="w-full">
            <textarea
              placeholder="Description"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="h-32 w-full p-2 rounded-md outline-none border border-input bg-[#f2efe8]"
            />
          </div>
        </div>

        {/* Jewelry Type */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">Jewelry Type</h4>
          <div>
            <div className="flex flex-wrap gap-2 border border-input bg-[#f2efe8] p-2 rounded-md">
              {(formik.values.jewelryType || []).map((type: string) => (
                <span
                  key={type}
                  className="flex items-center gap-1 px-2 py-1 rounded-md text-sm bg-[#f2efe8] border border-input capitalize"
                >
                  {type}
                  <button
                    type="button"
                    onClick={() =>
                      formik.setFieldValue(
                        "jewelryType",
                        formik.values.jewelryType.filter(
                          (t: string) => t !== type,
                        ),
                      )
                    }
                    className="text-gray-400 hover:text-red-500 transition-colors ml-0.5"
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder="Enter labels"
                className="flex-1 min-w-[120px] text-sm bg-transparent outline-none border rounded-md border-1 py-2  px-2 placeholder:text-gray-400"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const val = e.currentTarget.value.trim().toLowerCase();
                    if (
                      val &&
                      !(formik.values.jewelryType || []).includes(val)
                    ) {
                      formik.setFieldValue("jewelryType", [
                        ...(formik.values.jewelryType || []),
                        val,
                      ]);
                    }
                    e.currentTarget.value = "";
                  }
                  if (e.key === "Backspace" && e.currentTarget.value === "") {
                    e.preventDefault();
                    const current: string[] = formik.values.jewelryType || [];
                    if (current.length > 0) {
                      formik.setFieldValue("jewelryType", current.slice(0, -1));
                    }
                  }
                }}
              />
            </div>

            {/* Suggestions */}
            <div className="mt-1.5 text-sm whitespace-nowrap overflow-x-auto">
              {[
                "Ring",
                "Bracelet",
                "Earring",
                "Chain",
                "Bangle",
                "Necklace",
                "Anklet",
                "Pendant",
              ].map((suggestion, index, arr) => {
                const isSelected = (formik.values.jewelryType || [])
                  .map((t: string) => t.toLowerCase())
                  .includes(suggestion.toLowerCase());
                return (
                  <span key={suggestion} style={{ display: "inline" }}>
                    <span
                      style={{ display: "inline" }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        if (!isSelected) {
                          formik.setFieldValue("jewelryType", [
                            ...(formik.values.jewelryType || []),
                            suggestion.toLowerCase(),
                          ]);
                        }
                      }}
                      className="cursor-pointer  hover:underline"
                    >
                      {suggestion}
                    </span>
                    {index < arr.length - 1 && (
                      <span
                        style={{ display: "inline" }}
                        className="text-gray-300 text-xs"
                      >
                        ,{" "}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Used/New */}
        <div className="sm:text-end grid sm:grid-cols-2 items-start gap-4">
          <h4 className="text-sm mb-1 sm:mb-0 pt-3">Used/New</h4>
          <div>
            <select
              name="condition"
              value={formik.values.condition}
              onChange={(e) => {
                formik.handleChange(e);
                formik.setFieldValue(
                  "showChargesBox",
                  e.target.value === "New",
                );
              }}
              onBlur={formik.handleBlur}
              className={selectClass}
            >
              <option value="Used">Used</option>
              <option value="New">New</option>
            </select>

            {formik.values.showChargesBox && (
              <input
                name="makingCharges"
                placeholder="Enter charges if any"
                value={formik.values.newItemCharges || ""}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="mt-2 w-full border border-input bg-background px-3 py-2 text-sm h-12 rounded-md "
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
