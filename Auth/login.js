const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {
  Employees,
  Departments,
  Roles,
  Modules,
  Privileges,
} = require("../ORM/models");

const login = async (req, res) => {
  try {
    const { employeeId, password } = req.body;

    // Validate required fields
    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: "Employee ID is required",
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    // Find employee by ID with related department and role information
    const employee = await Employees.findOne({
      where: { EmployeesId: employeeId },
      include: [
        {
          model: Departments,
          attributes: ["DepartmentsId", "Name"],
        },
        {
          model: Roles,
          attributes: ["RolesId", "Name", "Description"],
        },
      ],
      attributes: [
        "EmployeesId",
        "Name",
        "Email",
        "Password",
        "Status",
        "DepartmentsId",
        "RolesId",
      ],
    });

    // Check if employee exists
    if (!employee) {
      return res.status(401).json({
        success: false,
        message: "Invalid employee ID or password",
      });
    }

    // Check if employee account is active
    if (employee.Status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Employee account is inactive. Please contact administrator.",
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, employee.Password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid employee ID or password",
      });
    }

    // Generate JWT token
    const tokenPayload = {
      employeeId: employee.EmployeesId,
      name: employee.Name,
      email: employee.Email,
      departmentId: employee.DepartmentsId,
      roleId: employee.RolesId,
      status: employee.Status,
    };

    // JWT secret should be in environment variables
    const jwtSecret = process.env.JWT_SECRET || "your-default-secret-key";
    const token = jwt.sign(tokenPayload, jwtSecret, {
      expiresIn: process.env.JWT_EXPIRES_IN || "24h",
      issuer: "SFCS-Jigani-Backend",
    });

    // Prepare response data (exclude password)
    const employeeData = {
      employeeId: employee.EmployeesId,
      name: employee.Name,
      email: employee.Email,
      status: employee.Status,
      department: employee.Department,
      role: employee.Role,
      loginTime: new Date().toISOString(),
    };

    // Initialize default values for privileges
    let accessibleModules = [];
    let privilegesSummary = {
      totalModules: 0,
      totalPrivileges: 0,
      permissionsSummary: {
        canCreate: 0,
        canRead: 0,
        canUpdate: 0,
        canDelete: 0,
        canActivate: 0,
        canTerminate: 0,
      },
      moduleAccess: [],
    };

    // Fetch user's accessible modules and privileges based on role
    try {
      if (Privileges && Modules) {
        const userPrivileges = await Privileges.findAll({
          where: { RolesId: employee.RolesId },
          include: [
            {
              model: Modules,
              attributes: ["ModulesId", "Name", "Description", "IsActive"],
              where: { IsActive: true },
            },
          ],
          attributes: [
            "PrivilegesId",
            "RolesId",
            "ModulesId",
            "CanCreate",
            "CanRead",
            "CanUpdate",
            "CanDelete",
            "CanActivate",
            "CanTerminate",
          ],
        });

        // Format modules with detailed permissions
        accessibleModules = userPrivileges.map((privilege) => ({
          privilegeId: privilege.PrivilegesId,
          moduleId: privilege.Module.ModulesId,
          moduleName: privilege.Module.Name,
          moduleDescription: privilege.Module.Description,
          permissions: {
            canCreate: privilege.CanCreate,
            canRead: privilege.CanRead,
            canUpdate: privilege.CanUpdate,
            canDelete: privilege.CanDelete,
            canActivate: privilege.CanActivate,
            canTerminate: privilege.CanTerminate,
          },
        }));

        // Create comprehensive privileges summary
        privilegesSummary = {
          totalModules: accessibleModules.length,
          totalPrivileges: userPrivileges.length,
          permissionsSummary: {
            canCreate: accessibleModules.filter((m) => m.permissions.canCreate)
              .length,
            canRead: accessibleModules.filter((m) => m.permissions.canRead)
              .length,
            canUpdate: accessibleModules.filter((m) => m.permissions.canUpdate)
              .length,
            canDelete: accessibleModules.filter((m) => m.permissions.canDelete)
              .length,
            canActivate: accessibleModules.filter(
              (m) => m.permissions.canActivate
            ).length,
            canTerminate: accessibleModules.filter(
              (m) => m.permissions.canTerminate
            ).length,
          },
          moduleAccess: accessibleModules.map((m) => ({
            moduleName: m.moduleName,
            accessLevel: [
              m.permissions.canCreate && "CREATE",
              m.permissions.canRead && "READ",
              m.permissions.canUpdate && "UPDATE",
              m.permissions.canDelete && "DELETE",
              m.permissions.canActivate && "ACTIVATE",
              m.permissions.canTerminate && "TERMINATE",
            ]
              .filter(Boolean)
              .join(", "),
          })),
        };
      } else {
        console.warn(
          "Privileges or Modules model not available, skipping privilege loading"
        );
      }
    } catch (privilegeError) {
      console.error("Error fetching user privileges:", privilegeError);
      // Continue with login even if privilege fetching fails
    }

    // Send success response
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        employee: employeeData,
        token: token,
        tokenType: "Bearer",
        expiresIn: process.env.JWT_EXPIRES_IN || "24h",
        modules: accessibleModules,
        privileges: privilegesSummary,
        userPermissions: {
          roleId: employee.RolesId,
          roleName: employee.Role?.Name,
          departmentId: employee.DepartmentsId,
          departmentName: employee.Department?.Name,
          accessibleModuleIds: accessibleModules.map((m) => m.moduleId),
          hasFullAccess: accessibleModules.some(
            (m) =>
              m.permissions.canCreate &&
              m.permissions.canRead &&
              m.permissions.canUpdate &&
              m.permissions.canDelete
          ),
        },
      },
    });

    // Log successful login
    console.log(
      `Employee ${employee.EmployeesId} (${
        employee.Name
      }) logged in at ${new Date().toISOString()}`
    );
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during login",
      error: error.message,
    });
  }
};

module.exports = login;
