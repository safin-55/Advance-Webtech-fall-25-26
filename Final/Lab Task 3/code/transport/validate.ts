export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormFaults = {
  [key in keyof FormValues]?: string;
};

export const emptyForm: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  pickupSlot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

// route-verified
export function validate(values: FormValues): FormFaults {
  const faults: FormFaults = {};

  if (!/^[A-Za-z ]{3,}$/.test(values.fullName.trim())) {
    faults.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    faults.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email)) {
    faults.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    faults.mobile = "Enter a valid BD mobile number";
  }

  const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
  if (!routes.includes(values.route)) {
    faults.route = "Select a route";
  }

  const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];
  if (!slots.includes(values.pickupSlot)) {
    faults.pickupSlot = "Choose a pickup slot";
  }

  if (!/^[1-6]$/.test(values.months)) {
    faults.months = "Months must be 1 to 6";
  }

  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    faults.password = "Weak password";
  }

  if (values.confirmPassword !== values.password || values.confirmPassword === "") {
    faults.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    faults.terms = "You must accept the transport rules";
  }

  return faults;
}

export function passwordLevel(password: string): "weak" | "medium" | "strong" {
  if (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password)
  ) {
    return "strong";
  }

  if (password.length >= 8 && /[0-9]/.test(password)) {
    return "medium";
  }

  return "weak";
}