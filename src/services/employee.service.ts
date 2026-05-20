import prisma from "../config/prisma";
import { EmployeePayload } from "../types/employee";

const create = async (data: Required<EmployeePayload>) => {
  return prisma.employee.create({ data });
};

const getAll = async () => {
  return prisma.employee.findMany();
};

const getById = async (id: number) => {
  return prisma.employee.findUnique({
    where: { id },
  });
};

const update = async (id: number, data: EmployeePayload) => {
  return prisma.employee.update({
    where: { id },
    data,
  });
};

const remove = async (id: number) => {
  return prisma.employee.delete({
    where: { id },
  });
};

const getMetricsByCountry = async (country: string) => {
  const result = await prisma.employee.aggregate({
    where: { country },
    _min: {
      salary: true,
    },
    _max: {
      salary: true,
    },
    _avg: {
      salary: true,
    },
  });

  return {
    country,
    minSalary: result._min.salary ?? 0,
    maxSalary: result._max.salary ?? 0,
    avgSalary: Number((result._avg.salary ?? 0).toFixed(2)),
  };
};

const getMetricsByJobTitle = async (jobTitle: string) => {
  const result = await prisma.employee.aggregate({
    where: { jobTitle },
    _avg: {
      salary: true,
    },
  });

  return {
    jobTitle,
    avgSalary: Math.round(result._avg.salary ?? 0),
  };
};

export const employeeService = {
  create,
  getAll,
  getById,
  update,
  remove,
  getMetricsByCountry,
  getMetricsByJobTitle,
};
