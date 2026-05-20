import request from "supertest";
import app from "../app";
import prisma from "../config/prisma";

describe("Employee API", () => {
  beforeEach(async () => {
    await prisma.employee.deleteMany();
  });

  const employeeData = {
    fullName: "Krati dosi",
    jobTitle: "software_engineer",
    country: "india",
    salary: 120000,
  };

  // ---------------------------
  // CREATE EMPLOYEE
  // ---------------------------
  describe("POST /employees", () => {
    it("should create a new employee", async () => {
      const response = await request(app).post("/employees").send(employeeData);

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        id: expect.any(Number),
        ...employeeData,
      });
    });

    it("should return 400 if required fields are missing", async () => {
      const response = await request(app).post("/employees").send({});

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        message: "Missing required fields",
      });
    });

    it("should return 400 if salary is invalid", async () => {
      const response = await request(app)
        .post("/employees")
        .send({
          ...employeeData,
          salary: -5000,
        });

      expect(response.status).toBe(400);
      expect(response.body).toMatchObject({
        message: "Invalid salary",
      });
    });
  });

  // ---------------------------
  // GET EMPLOYEES
  // ---------------------------
  describe("GET /employees", () => {
    it("should return all employees", async () => {
      const response = await request(app).get("/employees");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  // ---------------------------
  // GET EMPLOYEE BY ID
  // ---------------------------
  describe("GET /employees/:id", () => {
    it("should return employee by id", async () => {
      const created = await request(app).post("/employees").send(employeeData);

      const response = await request(app).get(`/employees/${created.body.id}`);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        id: created.body.id,
        ...employeeData,
      });
    });

    it("should return 404 if employee does not exist", async () => {
      const response = await request(app).get("/employees/99999");

      expect(response.status).toBe(404);
      expect(response.body).toMatchObject({
        message: "Employee not found",
      });
    });
  });

  // ---------------------------
  // UPDATE
  // ---------------------------
  describe("PUT /employees/:id", () => {
    it("should update employee details", async () => {
      const created = await request(app).post("/employees").send(employeeData);

      const updatedData = {
        fullName: "krati",
        jobTitle: "senior_engineer",
        country: "india",
        salary: 150000,
      };

      const response = await request(app)
        .put(`/employees/${created.body.id}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        id: created.body.id,
        ...updatedData,
      });
    });

    it("should return 404 when updating non-existing employee", async () => {
      const response = await request(app)
        .put("/employees/99999")
        .send(employeeData);

      expect(response.status).toBe(404);
      expect(response.body).toMatchObject({
        message: "Employee not found",
      });
    });
  });

  // ---------------------------
  // DELETE
  // ---------------------------
  describe("DELETE /employees/:id", () => {
    it("should delete employee", async () => {
      const created = await request(app).post("/employees").send(employeeData);

      const response = await request(app).delete(
        `/employees/${created.body.id}`,
      );

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        message: "Employee deleted successfully",
      });
    });

    it("should return 404 when deleting non-existing employee", async () => {
      const response = await request(app).delete("/employees/99999");

      expect(response.status).toBe(404);
      expect(response.body).toMatchObject({
        message: "Employee not found",
      });
    });
  });

  // ---------------------------
  // GET EMPLOYEE SALARY DETAILS
  // ---------------------------
  describe("GET /employees/:id/salary", () => {
    it("should calculate salary for employee in India", async () => {
      const created = await request(app).post("/employees").send(employeeData);

      const response = await request(app).get(
        `/employees/${created.body.id}/salary`,
      );

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        employeeId: created.body.id,
        grossSalary: 120000,
        deduction: 12000,
        netSalary: 108000,
      });
    });

    it("should calculate salary for employee in United States", async () => {
      const usEmployee = {
        fullName: "john doe",
        jobTitle: "engineer",
        country: "united_states",
        salary: 100000,
      };

      const created = await request(app).post("/employees").send(usEmployee);

      const response = await request(app).get(
        `/employees/${created.body.id}/salary`,
      );

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        employeeId: created.body.id,
        grossSalary: 100000,
        deduction: 12000,
        netSalary: 88000,
      });
    });

    it("should return no deductions for other countries", async () => {
      const employee = {
        fullName: "alice",
        jobTitle: "developer",
        country: "canada",
        salary: 90000,
      };

      const created = await request(app).post("/employees").send(employee);

      const response = await request(app).get(
        `/employees/${created.body.id}/salary`,
      );

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        employeeId: created.body.id,
        grossSalary: 90000,
        deduction: 0,
        netSalary: 90000,
      });
    });

    it("should return 404 if employee does not exist for salary calculation", async () => {
      const response = await request(app).get("/employees/99999/salary");

      expect(response.status).toBe(404);
      expect(response.body).toMatchObject({
        message: "Employee not found",
      });
    });
  });

  // ---------------------------
  // GET EMPLOYEE METRICS
  // ---------------------------

  describe("GET /employees/metrics", () => {
    it("should return min, max and average salary by country", async () => {
      await request(app).post("/employees").send({
        fullName: "test employee1",
        jobTitle: "developer",
        country: "india",
        salary: 100000,
      });

      await request(app).post("/employees").send({
        fullName: "test employee2",
        jobTitle: "developer",
        country: "india",
        salary: 200000,
      });

      const response = await request(app).get(
        "/employees/metrics?country=india",
      );

      expect(response.status).toBe(200);
      expect(response.body).toMatchObject({
        country: "india",
        minSalary: 100000,
        maxSalary: 200000,
      });
      expect(response.body.avgSalary).toBe(150000);
    });

    it("should return average salary by job title", async () => {
      await request(app).post("/employees").send({
        fullName: "test employee1",
        jobTitle: "engineer",
        country: "india",
        salary: 100000,
      });

      await request(app).post("/employees").send({
        fullName: "test employee2",
        jobTitle: "engineer",
        country: "united_states",
        salary: 200000,
      });

      const response = await request(app).get(
        "/employees/metrics?jobTitle=engineer",
      );

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        jobTitle: "engineer",
        avgSalary: 150000,
      });
    });
  });
});
