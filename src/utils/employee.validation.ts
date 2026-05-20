import { EmployeePayload } from "../types/employee";

export const validateEmployee = (data: EmployeePayload) => {
  const { fullName, jobTitle, country, salary } = data;

  if (!fullName || !jobTitle || !country || salary == null) {
    return { valid: false, message: "Missing required fields" };
  }

  if (salary <= 0) {
    return { valid: false, message: "Invalid salary" };
  }

  return { valid: true };
};
