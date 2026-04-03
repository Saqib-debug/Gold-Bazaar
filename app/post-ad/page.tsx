"use client";

import Link from "next/link";
import { FormikHandlers, FormikHelpers, useFormik } from "formik";
import * as Yup from "yup";
import { ClipboardList, Camera, BadgeDollarSign } from "lucide-react";
import FileUploadDropzone from "../components/upload";

interface GForm {
  status: string;
  title: string;
  city: string;
  priceOption: string;
  karat: string;
  weight: string;
  price: string;
  jewelryType: string[];
  condition: string;
  makingCharges: string;
  description: string;
}

export default function PostAddPage() {
  const initialValues: GForm = {
    status: "",
    title: "",
    city: "",
    priceOption: "",
    karat: "",
    weight: "",
    price: "",
    jewelryType: [],
    condition: "",
    makingCharges: "",
    description: "",
  };

  const validationSchema = Yup.object({
    status: Yup.string().required("Status is required"),
    title: Yup.string().required("Title is required"),
    city: Yup.string().required("City is required"),
    priceOption: Yup.string().required("Price option is required"),
    karat: Yup.string().required("Gold karat is required"),
    weight: Yup.number()
      .typeError("Enter a valid weight")
      .positive("Weight must be greater than 0")
      .required("Weight is required"),
    price: Yup.number()
      .typeError("Enter a valid price")
      .min(0, "Price cannot be negative")
      .required("Price is required"),
    jewelryType: Yup.array().of(Yup.string()),
    condition: Yup.string().required("Condition is required"),
    makingCharges: Yup.number()
      .typeError("Enter valid making charges")
      .min(0, "Cannot be negative")
      .when("condition", {
        is: "new",
        then: (schema) =>
          schema.required("Making charges are required for new items"),
        otherwise: (schema) => schema.notRequired(),
      }),
    description: Yup.string().max(500, "Max 500 characters"),
  });
  const onSubmit = (values: GForm, actions: FormikHelpers<GForm>) => {
    console.log("Form data:", values);
    actions.setSubmitting(false);
  };

  const formik = useFormik<GForm>({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Steps Banner ── */}
      <section
        className="py-10 px-4 rounded-md border border-gray-300"
        style={{ backgroundColor: "hsl(40, 28%, 93%)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Sell Your Gold With 3 Easy and Simple Steps!
          </h2>
          <p className="text-sm text-gray-500 mb-10">
            Its free and takes less than a minute
          </p>

          {/* Steps row */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Step 1 */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-yellow-50 border-2 border-yellow-400 flex items-center justify-center">
                  <ClipboardList size={28} className="text-yellow-500" />
                </div>
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-800">
                Enter Your Gold Info
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-yellow-50 border-2 border-yellow-400 flex items-center justify-center">
                  <Camera size={28} className="text-yellow-500" />
                </div>
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-800">
                Upload a Photo
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-yellow-50 border-2 border-yellow-400 flex items-center justify-center">
                  <BadgeDollarSign size={28} className="text-yellow-500" />
                </div>
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-800">
                Enter Your Selling Price
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Empty Section */}

      <section className="max-w-[calc(100%-60px)] mt-[50px] mx-auto bg-white p-6 rounded-md shadow-md">
        <h2 className="text-xl font-semibold mb-4">Gold Information Form</h2>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          {/* Status */}
          <div>
            <label className="block mb-1 text-sm font-medium">Status</label>
            <select
              name="status"
              value={formik.values.status}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            {formik.touched.status && formik.errors.status && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.status}
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block mb-1 text-sm font-medium">Title</label>
            <input
              type="text"
              name="title"
              placeholder="Gold Title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.title}</p>
            )}
          </div>

          {/* City */}
          <div>
            <label className="block mb-1 text-sm font-medium">City</label>
            <select
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select City</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
            </select>
            {formik.touched.city && formik.errors.city && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.city}</p>
            )}
          </div>

          {/* Price Option */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Choose how to set the price
            </label>
            <select
              name="priceOption"
              value={formik.values.priceOption}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select Option</option>
              <option value="manual">Enter Price Manually</option>
              <option value="automatic">Get Price Automatically</option>
            </select>
            {formik.touched.priceOption && formik.errors.priceOption && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.priceOption}
              </p>
            )}
          </div>

          {/* Gold Karat */}
          <div>
            <label className="block mb-1 text-sm font-medium">Gold Karat</label>
            <select
              name="karat"
              value={formik.values.karat}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select Gold Karat</option>
              <option value="16K">16K - Rs. 7,500</option>
              <option value="17K">17K - Rs. 8,000</option>
              <option value="18K">18K - Rs. 9,000</option>
              <option value="19K">19K - Rs. 10,000</option>
              <option value="20K">20K - Rs. 11,000</option>
              <option value="21K">21K - Rs. 12,000</option>
              <option value="22K">22K - Rs. 13,000</option>
              <option value="23K">23K - Rs. 14,000</option>
              <option value="24K">24K - Rs. 15,000</option>
            </select>
            {formik.touched.karat && formik.errors.karat && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.karat}</p>
            )}
          </div>

          {/* Weight in Grams */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Weight <span className="text-gray-400 font-normal">(Grams)</span>
            </label>
            <input
              type="number"
              name="weight"
              placeholder="e.g. 12.5"
              min="0"
              step="0.01"
              value={formik.values.weight}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            />
            {formik.values.weight && !isNaN(Number(formik.values.weight)) && (
              <p className="text-yellow-600 text-xs mt-1 font-medium">
                In Tola: {(Number(formik.values.weight) / 11.6638).toFixed(4)}
              </p>
            )}
            {formik.touched.weight && formik.errors.weight && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.weight}
              </p>
            )}
          </div>

          {/* Price (Rs.) */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Price <span className="text-gray-400 font-normal">(Rs.)</span>
            </label>
            <input
              type="number"
              name="price"
              placeholder="e.g. 150000"
              min="0"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.price}</p>
            )}
          </div>

          {/* Jewelry Type — multi-select chips */}
          <div>
            <label className="block mb-2 text-sm font-medium">
              Jewelry Type{" "}
              <span className="text-gray-400 font-normal">
                (Select one or more)
              </span>
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                "Ring",
                "Bracelet",
                "Earring",
                "Chain",
                "Bangle",
                "Necklace",
                "Anklet",
                "Pendant",
              ].map((type) => {
                const selected: string[] = formik.values.jewelryType || [];
                const isSelected = selected.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      const next = isSelected
                        ? selected.filter((t) => t !== type)
                        : [...selected, type];
                      formik.setFieldValue("jewelryType", next);
                    }}
                    className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-colors
                ${
                  isSelected
                    ? "bg-yellow-400 border-yellow-400 text-white"
                    : "bg-white border-gray-300 text-gray-600 hover:border-yellow-400 hover:text-yellow-600"
                }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
            {formik.touched.jewelryType && formik.errors.jewelryType && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.jewelryType}
              </p>
            )}
          </div>

          {/* Condition: Used / New */}
          <div>
            <label className="block mb-1 text-sm font-medium">Condition</label>
            <select
              name="condition"
              value={formik.values.condition}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select Condition</option>
              <option value="new">New</option>
              <option value="used">Used</option>
            </select>
            {formik.touched.condition && formik.errors.condition && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.condition}
              </p>
            )}
          </div>

          {/* Making Charges — only shown when condition === "new" */}
          {formik.values.condition === "new" && (
            <div className="p-0">
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Making Charges{" "}
                <span className="text-gray-400 font-normal">(Rs.)</span>
              </label>
              <input
                type="number"
                name="makingCharges"
                placeholder="e.g. 5000"
                min="0"
                value={formik.values.makingCharges}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 px-3 py-2 rounded bg-white"
              />
              <p className="text-xs text-gray-500 mt-1">
                Making charges apply for new jewellery items.
              </p>
              {formik.touched.makingCharges && formik.errors.makingCharges && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.makingCharges}
                </p>
              )}
            </div>
          )}

          {/* Description (Optional) */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Ad Description{" "}
              <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <textarea
              name="description"
              placeholder="Describe your gold item — purity, design, occasion suitability, etc."
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              rows={4}
              className="w-full border px-3 py-2 rounded resize-y"
            />
            <p className="text-xs text-gray-400 text-right mt-1">
              {(formik.values.description || "").length}/500
            </p>
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.description}
              </p>
            )}
          </div>
        </form>
      </section>
      {/* Upload Section */}
      <section className="max-w-[calc(100%-60px)] mt-[40px] mx-auto bg-white p-6 rounded-md shadow-md">
        <h2 className="text-xl font-semibold mb-2">Upload Gold Images</h2>
        <p className="text-sm text-gray-500 mb-6">
          Upload clear photos to attract more buyers
        </p>

        <FileUploadDropzone />
      </section>
    </div>
  );
}
