import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

// Load environment variables
dotenv.config();

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/trustyhands";

const seedAdmins = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const admins = [
      {
        fullName: "Khyathi Sree",
        email: "khyathisree@trustyhands.com",
        password: "adminpassword1",
        role: "admin",
        phone: "9988776655",
        address: {
          line: "Admin Block 1",
          city: "Guntur",
          state: "Andhra Pradesh",
          pincode: "522001",
        },
      },
      {
        fullName: "Durga Sravanthi",
        email: "durgasravanthi@trustyhands.com",
        password: "adminpassword2",
        role: "admin",
        phone: "1234567890",
        address: {
          line: "Admin Block 2",
          city: "Guntur",
          state: "Andhra Pradesh",
          pincode: "522001",
        },
      },
      {
        fullName: "Shruthi Deepika",
        email: "shruthideepika@trustyhands.com",
        password: "adminpassword3",
        role: "admin",
        phone: "9876543210",
        address: {
          line: "Admin Block 3",
          city: "Guntur",
          state: "Andhra Pradesh",
          pincode: "522001",
        },
      },
    ];

    // Check existing admins and insert appropriately
    for (const adminData of admins) {
      const existingAdmin = await User.findOne({
        email: adminData.email,
      });

      if (!existingAdmin) {
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(
          adminData.password,
          salt
        );

        await User.create({
          ...adminData,
          password: hashedPassword,
        });

        console.log(
          `Successfully created admin: ${adminData.fullName} (${adminData.email})`
        );
      } else {
        console.log(`Admin ${adminData.email} already exists.`);
      }
    }

    console.log("Admin seeding completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding admins:", error);
    process.exit(1);
  }
};

seedAdmins();