const deductionRates: Record<string, number> = {
  india: 0.1,
  united_states: 0.12,
};

export const calculateSalary = (country: string, grossSalary: number) => {
  const deductionRate = deductionRates[country] || 0;

  const deduction = grossSalary * deductionRate;
  const netSalary = grossSalary - deduction;

  return {
    grossSalary,
    deduction,
    netSalary,
  };
};
