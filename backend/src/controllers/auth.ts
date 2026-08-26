import { Request, Response } from "express";
import { prisma } from "../config/db";

// Hardcoded default Admin configuration matching client request
const ADMIN_EMAIL = "admin@smartmoyi.com";
const ADMIN_PASSWORD = "Admin@12345";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required" });
      return;
    }

    // Verify admin credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Find or create admin role
      let adminRole = await prisma.role.findFirst({ where: { name: "Admin" } });
      if (!adminRole) {
        adminRole = await prisma.role.create({
          data: { name: "Admin", permissions: JSON.stringify(["ALL"]) },
        });
      }

      // Find or create admin user in DB
      let adminUser = await prisma.user.findUnique({ where: { email } });
      if (!adminUser) {
        adminUser = await prisma.user.create({
          data: {
            email,
            name: "Principal Administrator",
            password: ADMIN_PASSWORD, // stored plain for mock/dev
            roleId: adminRole.id,
          },
        });
      }

      // Generate a simple dev JWT payload (role encoded)
      const token = Buffer.from(JSON.stringify({ id: adminUser.id, email: adminUser.email, role: "admin" })).toString("base64");

      res.json({
        success: true,
        token,
        user: {
          id: adminUser.id,
          email: adminUser.email,
          name: adminUser.name,
          role: "admin",
        },
      });
      return;
    }

    // Verify standard User credentials in database
    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });

    if (!user || user.password !== password) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const userRole = user.role.name.toLowerCase() === "admin" ? "admin" : "user";
    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email, role: userRole })).toString("base64");

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: userRole,
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const googleAuth = async (req: Request, res: Response) => {
  try {
    const { email, name, googleToken } = req.body;

    if (!email) {
      res.status(400).json({ error: "Google email is required" });
      return;
    }

    // Check if Google account matches the target admin email
    let roleName = "user";
    if (email === ADMIN_EMAIL) {
      roleName = "admin";
    }

    let role = await prisma.role.findFirst({ where: { name: roleName === "admin" ? "Admin" : "User" } });
    if (!role) {
      role = await prisma.role.create({
        data: { name: roleName === "admin" ? "Admin" : "User", permissions: JSON.stringify(roleName === "admin" ? ["ALL"] : ["READ"]) },
      });
    }

    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: name || "Google User",
          password: "GOOGLE_OAUTH_OOB",
          roleId: role.id,
        },
      });
    }

    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email, role: roleName })).toString("base64");

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: roleName,
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const signup = async (req: Request, res: Response) => {
  try {
    const { email, name, password } = req.body;

    if (!email || !name || !password) {
      res.status(400).json({ error: "Missing required signup parameters" });
      return;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(400).json({ error: "User already exists with this email" });
      return;
    }

    let userRole = await prisma.role.findFirst({ where: { name: "User" } });
    if (!userRole) {
      userRole = await prisma.role.create({
        data: { name: "User", permissions: JSON.stringify(["READ"]) },
      });
    }

    const user = await prisma.user.create({
      data: {
        email,
        name,
        password,
        roleId: userRole.id,
      },
    });

    const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email, role: "user" })).toString("base64");

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: "user",
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
