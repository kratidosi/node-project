import { Router } from "express";
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeeSalary,
  getEmployeeMetrics,
} from "../controllers/employee.controller";

const router = Router();

router.post("/", createEmployee);
router.get("/metrics", getEmployeeMetrics);
router.get("/:id/salary", getEmployeeSalary);
router.get("/", getEmployees);
router
  .route("/:id")
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

export default router;
