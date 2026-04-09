"use client";

import { useState } from "react";
import { useFormik, FormikHelpers } from "formik";
import * as Yup from "yup";

import StepsBanner from "../../components/stepsbanner";
import GoldInfoSection from "../../components/GoldInfoSection";
import UploadSection from "../../components/UploadSection";
import ContactSection from "../../components/ContactSection";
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
  mobile: string;
  secondaryMobile: string;
  // managedBy: boolean;
}

export default function PostAddPage() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadError, setUploadError] = useState("");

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
    mobile: "",
    secondaryMobile: "",
  };

  const validationSchema = Yup.object({
    status: Yup.string().notRequired(),
    title: Yup.string().required("Title is required"),
    city: Yup.string().notRequired(),
    priceOption: Yup.string().notRequired(),
    karat: Yup.string().required("Gold karat is required"),
    weight: Yup.number()
      .typeError("Weight must be a number")
      .required("Weight is required"),
    price: Yup.number()
      .typeError("Price must be a number")
      .required("Price is required"),
    jewelryType: Yup.array().of(Yup.string()).notRequired(),
    condition: Yup.string().notRequired(),
    makingCharges: Yup.number()
      .typeError("Making charges must be a number")
      .notRequired(),
    description: Yup.string().notRequired(),
    mobile: Yup.string().required("Mobile number is required"),
    // secondaryMobile: Yup.string().notRequired(),
    // managedBy: Yup.boolean().notRequired(),
  });

  const onSubmit = (values: GForm, actions: FormikHelpers<GForm>) => {
    if (uploadedFiles.length === 0) {
      setUploadError("Please upload at least one photo.");
      actions.setSubmitting(false);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const base64Image = reader.result;
      let existingData = JSON.parse(
        localStorage.getItem("goldFormData") || "[]",
      );
      if (!Array.isArray(existingData)) {
        existingData = [];
      }
      const newProduct = {
        id: Date.now(),
        ...values,
        image: base64Image,
        imageCount: uploadedFiles.length,
      };
      const updatedData = [...existingData, newProduct];
      localStorage.setItem("goldFormData", JSON.stringify(updatedData));
      actions.resetForm();
      setUploadedFiles([]);
      setUploadError("");
      alert("Ad saved successfully!");
      actions.setSubmitting(false);
    };
    reader.readAsDataURL(uploadedFiles[0]);
  };
  const formik = useFormik<GForm>({
    initialValues,
    validationSchema,
    onSubmit,
  });
  console.log("Errors:", formik.errors);
  console.log("Touched:", formik.touched);

  return (
    <div className="min-h-screen bg-[hsl(40,28%,93%)]">
      <StepsBanner />

      <form onSubmit={formik.handleSubmit}>
        <GoldInfoSection formik={formik} />

        <UploadSection
          uploadedFiles={uploadedFiles}
          setUploadedFiles={setUploadedFiles}
          uploadError={uploadError}
          setUploadError={setUploadError}
        />

        <ContactSection formik={formik} />

        <div className="max-w-[950px] mx-auto mt-[20px] mb-[50px] flex justify-end">
          <button
            type="submit"
            className="bg-[#BE890E] text-white px-8 py-3 rounded-xl"
          >
            Submit & Continue
          </button>
        </div>
      </form>
    </div>
  );
}
