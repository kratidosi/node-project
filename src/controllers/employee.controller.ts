import { Request, Response } from "express";
import { employeeService } from "../services/employee.service";
import { validateEmployee } from "../utils/employee.validation";
import { calculateSalary } from "../utils/salary";

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const validation = validateEmployee(req.body);

    if (!validation.valid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    const employeeData = {
      ...req.body,
      country: req.body.country?.toLowerCase().trim(),
      jobTitle: req.body.jobTitle?.toLowerCase().trim(),
    };

    const employee = await employeeService.create(employeeData);
    return res.status(201).json(employee);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create employee",
    });
  }
};

export const getEmployees = async (_req: Request, res: Response) => {
  try {
    const employees = await employeeService.getAll();
    return res.status(200).json(employees);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch employees",
    });
  }
};

export const getEmployeeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid employee ID",
      });
    }

    const employee = await employeeService.getById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json(employee);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch employee",
    });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existingEmployee = await employeeService.getById(id);

    if (!existingEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const validation = validateEmployee(req.body);

    if (!validation.valid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    const updatedData = {
      ...req.body,
      country: req.body.country?.toLowerCase().trim(),
      jobTitle: req.body.jobTitle?.toLowerCase().trim(),
    };

    const updatedEmployee = await employeeService.update(id, updatedData);

    return res.status(200).json(updatedEmployee);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update employee",
    });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const existingEmployee = await employeeService.getById(id);

    if (!existingEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    await employeeService.remove(id);
    return res.status(200).json({
      message: "Employee deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete employee",
    });
  }
};

export const getEmployeeSalary = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const employee = await employeeService.getById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const salaryDetails = calculateSalary(employee.country, employee.salary);
    return res.status(200).json({
      employeeId: employee.id,
      ...salaryDetails,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to calculate salary",
    });
  }
};

export const getEmployeeMetrics = async (req: Request, res: Response) => {
  try {
    const { country, jobTitle } = req.query;

    if (country && jobTitle) {
      return res.status(400).json({
        message: "Provide only one filter: country or jobTitle",
      });
    }

    if (country) {
      const normalizedCountry = country.toString().trim().toLowerCase();
      const result =
        await employeeService.getMetricsByCountry(normalizedCountry);
      return res.status(200).json(result);
    }

    if (jobTitle) {
      const normalizedJobTitle = jobTitle.toString().trim().toLowerCase();
      const result =
        await employeeService.getMetricsByJobTitle(normalizedJobTitle);
      return res.status(200).json(result);
    }

    return res.status(400).json({
      message: "country or jobTitle is required",
    });
  } catch {
    return res.status(500).json({
      message: "Failed to fetch metrics",
    });
  }
};
