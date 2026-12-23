"use client";

const TRANSIT_KEY = "AWT-26";

import { useState } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import { emptyForm, FormValues, FormFaults, validate } from "./validate";

const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const pickupSlots = ["7:00 AM", "8:30 AM", "10:00 AM"];

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [formFaults, setFormFaults] = useState<FormFaults>(validate(emptyForm));
  const [showPass, setShowPass] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const errorCount = Object.keys(formFaults).length;
  const hasTouchedField = Object.values(touched).some(Boolean);
  const formIsValid = errorCount === 0;

  function changeValue(field: keyof FormValues, value: string | boolean) {
    const updatedValues = { ...values, [field]: value } as FormValues;
    setValues(updatedValues);
    setFormFaults(validate(updatedValues));
  }

  function touchField(field: keyof FormValues) {
    setTouched((current) => ({ ...current, [field]: true }));
    setFormFaults(validate(values));
  }

  function inputStyle(field: keyof FormValues) {
    if (touched[field] && formFaults[field]) {
      return "w-full rounded-md border border-red-500 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-red-100";
    }
    if (touched[field] && !formFaults[field]) {
      return "w-full rounded-md border border-green-600 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-green-100";
    }
    return inputClass;
  }

  function resetForm() {
    setValues(emptyForm);
    setTouched({});
    setFormFaults(validate(emptyForm));
    setShowPass(false);
    setShowPassword(false);
  }

  function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const allTouched: Partial<Record<keyof FormValues, boolean>> = {};
    Object.keys(emptyForm).forEach((key) => {
      allTouched[key as keyof FormValues] = true;
    });
    setTouched(allTouched);

    const currentFaults = validate(values);
    setFormFaults(currentFaults);

    if (Object.keys(currentFaults).length === 0) {
      setShowPass(true);
    }
  }

  if (showPass) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
        <PassCard
          name={values.fullName}
          studentId={values.studentId}
          route={values.route}
          pickupSlot={values.pickupSlot}
          months={Number(values.months)}
          onApplyAgain={resetForm}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <p className="text-sm font-semibold text-blue-700">AIUB Student Services</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Monthly Transport Pass</h1>
          <p className="mt-2 text-sm text-slate-600">
            Complete the form below to apply for a monthly bus pass.
          </p>
        </header>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-slate-800">Student information</h2>
              <p className="mt-1 text-xs text-slate-500">Please enter your details correctly.</p>
            </div>
            <p className="text-sm font-semibold text-slate-700">Monthly fare: 1,500 Tk</p>
          </div>

          <form onSubmit={submitForm} noValidate>
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <FormField label="Full Name" error={formFaults.fullName} touched={touched.fullName}>
                <input value={values.fullName} onChange={(e) => changeValue("fullName", e.target.value)} onBlur={() => touchField("fullName")} className={inputStyle("fullName")} placeholder="Enter your full name" />
              </FormField>

              <FormField label="Student ID" error={formFaults.studentId} touched={touched.studentId}>
                <input value={values.studentId} onChange={(e) => changeValue("studentId", e.target.value)} onBlur={() => touchField("studentId")} className={inputStyle("studentId")} placeholder="23-51234-1" />
              </FormField>

              <FormField label="AIUB Email" error={formFaults.email} touched={touched.email}>
                <input type="email" value={values.email} onChange={(e) => changeValue("email", e.target.value)} onBlur={() => touchField("email")} className={inputStyle("email")} placeholder="name@student.aiub.edu" />
              </FormField>

              <FormField label="Mobile" error={formFaults.mobile} touched={touched.mobile}>
                <input type="tel" value={values.mobile} onChange={(e) => changeValue("mobile", e.target.value)} onBlur={() => touchField("mobile")} className={inputStyle("mobile")} placeholder="01XXXXXXXXX" inputMode="numeric" />
              </FormField>

              <FormField label="Route" error={formFaults.route} touched={touched.route}>
                <select value={values.route} onChange={(e) => changeValue("route", e.target.value)} onBlur={() => touchField("route")} className={inputStyle("route")}>
                  <option value="">Select a route</option>
                  {routes.map((route) => <option key={route} value={route}>{route}</option>)}
                </select>
              </FormField>

              <FormField label="Months" error={formFaults.months} touched={touched.months}>
                <input type="number" min="1" max="6" step="1" value={values.months} onChange={(e) => changeValue("months", e.target.value)} onBlur={() => touchField("months")} className={inputStyle("months")} placeholder="Enter 1 to 6" />
              </FormField>

              <FormField label="Pickup Slot" error={formFaults.pickupSlot} touched={touched.pickupSlot}>
                <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
                  {pickupSlots.map((slot) => (
                    <label key={slot} className="flex items-center gap-2 text-sm text-slate-700">
                      <input type="radio" name="pickupSlot" value={slot} checked={values.pickupSlot === slot} onChange={(e) => changeValue("pickupSlot", e.target.value)} onBlur={() => touchField("pickupSlot")} className="h-4 w-4 accent-blue-600" />
                      {slot}
                    </label>
                  ))}
                </div>
              </FormField>

              <FormField label="Password" error={formFaults.password} touched={touched.password}>
                <div className="relative">
                  <input type={showPassword ? "text" : "password"} value={values.password} onChange={(e) => changeValue("password", e.target.value)} onBlur={() => touchField("password")} className={`${inputStyle("password")} pr-16`} placeholder="Create a password" />
                  <button type="button" onClick={() => setShowPassword((current) => !current)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-blue-700">
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <StrengthMeter password={values.password} />
              </FormField>

              <FormField label="Confirm Password" error={formFaults.confirmPassword} touched={touched.confirmPassword}>
                <input type={showPassword ? "text" : "password"} value={values.confirmPassword} onChange={(e) => changeValue("confirmPassword", e.target.value)} onBlur={() => touchField("confirmPassword")} className={inputStyle("confirmPassword")} placeholder="Enter password again" />
              </FormField>

              <div className="md:col-span-2 rounded-md bg-slate-50 p-4">
                <FormField label="Terms and Conditions" error={formFaults.terms} touched={touched.terms}>
                  <label className="flex items-start gap-2 text-sm text-slate-600">
                    <input type="checkbox" checked={values.terms} onChange={(e) => changeValue("terms", e.target.checked)} onBlur={() => touchField("terms")} className="mt-1 h-4 w-4 accent-blue-600" />
                    <span>I agree to follow the AIUB transport rules and regulations.</span>
                  </label>
                </FormField>
              </div>
            </div>

            {hasTouchedField && errorCount > 0 && (
              <p className="mt-6 text-sm font-medium text-red-600">
                {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
              </p>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">All fields must be valid before applying.</p>
              <button type="submit" disabled={!formIsValid} className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500">
                Apply for Transport Pass
              </button>
            </div>
          </form>
        </section>

        <footer className="mt-5 text-center text-xs text-slate-500">
          AIUB Transport Pass Application
        </footer>
      </div>
    </main>
  );
}
