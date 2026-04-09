"use client";

import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import flags from "react-phone-number-input/flags";

interface Props {
  formik: any;
}

export default function ContactSection({ formik }: Props) {
  return (
    <section className="max-w-[950px] mt-[50px] mb-[50px] mx-auto p-6 rounded-3xl shadow-md border border-gray-300 bg-[hsl(40,28%,93%)]">
      <h2 className="text-xl font-semibold mb-4">Contact Information</h2>

      <div className="mb-4">
        <label>Mobile Number *</label>
        <PhoneInput
          defaultCountry="PK"
          international
          flags={flags}
          value={formik.values.mobile}
          onChange={(value) => formik.setFieldValue("mobile", value)}
          onBlur={() => formik.setFieldTouched("mobile", true)}
        />
        {formik.touched.mobile && formik.errors.mobile && (
          <p className="text-red-500 text-sm">{formik.errors.mobile}</p>
        )}
      </div>

      <div>
        <label>Secondary Mobile</label>
        <PhoneInput
          defaultCountry="PK"
          international
          flags={flags}
          value={formik.values.secondaryMobile}
          onChange={(value) =>
            formik.setFieldValue("secondaryMobile", value ?? "")
          }
        />
      </div>
    </section>
  );
}
