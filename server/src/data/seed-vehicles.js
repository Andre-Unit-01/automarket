import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import Vehicle from "../models/vehicle.js";

const vehicles = [
  {
    year: 2023,
    make: "Toyota",
    model: "Camry",
    trim: "SE",
    vin: "4T1G11AK5PU123001",
    priceCents: 2599500,
    mileage: 18500,
    condition: "used",
    bodyStyle: "Sedan",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A reliable midsize sedan with a comfortable interior, modern safety features, and excellent fuel economy.",
    imageUrl: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 2022,
    make: "Honda",
    model: "Accord",
    trim: "Sport",
    vin: "1HGCY1F34NA123002",
    priceCents: 2475000,
    mileage: 24300,
    condition: "used",
    bodyStyle: "Sedan",
    transmission: "CVT",
    fuelType: "Gasoline",
    description:
      "A spacious and efficient sedan featuring a sporty design, responsive handling, and a well-equipped cabin.",
    imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    dealerName: "Garden State Motors",
    status: "available",
  },
  {
    year: 2024,
    make: "Tesla",
    model: "Model 3",
    trim: "Long Range",
    vin: "5YJ3E1EA8RF123003",
    priceCents: 3499000,
    mileage: 8200,
    condition: "used",
    bodyStyle: "Sedan",
    transmission: "Automatic",
    fuelType: "Electric",
    description:
      "An all-electric sedan with long-range capability, minimalist interior design, and advanced driver assistance features.",
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 2021,
    make: "Ford",
    model: "F-150",
    trim: "XLT",
    vin: "1FTFW1E54MFA12304",
    priceCents: 3295000,
    mileage: 41200,
    condition: "used",
    bodyStyle: "Pickup Truck",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A versatile full-size pickup with strong towing capability, a spacious cabin, and practical utility features.",
    imageUrl: "https://images.unsplash.com/photo-1551830820-330a71b99659",
    dealerName: "Garden State Motors",
    status: "available",
  },
  {
    year: 2023,
    make: "BMW",
    model: "330i",
    trim: "xDrive",
    vin: "3MW5R7J09P8A12305",
    priceCents: 3699000,
    mileage: 15600,
    condition: "used",
    bodyStyle: "Sedan",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A luxury sport sedan combining precise handling, premium interior materials, and modern technology.",
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 2022,
    make: "Jeep",
    model: "Grand Cherokee",
    trim: "Limited",
    vin: "1C4RJFBG8NC123006",
    priceCents: 3150000,
    mileage: 28700,
    condition: "used",
    bodyStyle: "SUV",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A midsize SUV with a comfortable interior, capable performance, and useful technology for everyday driving.",
    imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 2024,
    make: "Hyundai",
    model: "Tucson",
    trim: "SEL",
    vin: "5NMJBCDE4RH123007",
    priceCents: 2899000,
    mileage: 5900,
    condition: "used",
    bodyStyle: "SUV",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A modern compact SUV with generous passenger space, practical cargo capacity, and convenient safety technology.",
    imageUrl: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
    dealerName: "Garden State Motors",
    status: "available",
  },
  {
    year: 2020,
    make: "Chevrolet",
    model: "Corvette",
    trim: "Stingray",
    vin: "1G1YB2D48L5123008",
    priceCents: 5899000,
    mileage: 22100,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A performance-focused sports car with striking styling, powerful acceleration, and a driver-oriented cockpit.",
    imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 2023,
    make: "Mercedes-Benz",
    model: "C-Class",
    trim: "C300",
    vin: "W1KAF4HB3PR123009",
    priceCents: 3895000,
    mileage: 13200,
    condition: "used",
    bodyStyle: "Sedan",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A premium luxury sedan with refined styling, a sophisticated interior, and advanced driver technology.",
    imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 2025,
    make: "Toyota",
    model: "RAV4",
    trim: "LE",
    vin: "2T3F1RFV5SW123010",
    priceCents: 2999000,
    mileage: 0,
    condition: "new",
    bodyStyle: "SUV",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A new compact SUV offering versatile cargo space, modern safety features, and dependable everyday performance.",
    imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b",
    dealerName: "Metro Auto Group",
    status: "available",
  },
];

async function seedVehicles() {
  try {
    await connectDatabase();

    const operations = vehicles.map((vehicle) => ({
      updateOne: {
        filter: { vin: vehicle.vin },
        update: { $set: vehicle },
        upsert: true,
      },
    }));

    const result = await Vehicle.bulkWrite(operations);

    const seededVehicles = await Vehicle.find({
      vin: { $in: vehicles.map((vehicle) => vehicle.vin) },
    }).select("year make model vin priceCents");

    console.log("Vehicle seeding completed.");
    console.log(`Inserted: ${result.upsertedCount}`);
    console.log(`Updated: ${result.modifiedCount}`);
    console.log(`Confirmed in MongoDB: ${seededVehicles.length}`);

    seededVehicles.forEach((vehicle) => {
      console.log(
        `${vehicle.year} ${vehicle.make} ${vehicle.model} - $${(vehicle.priceCents / 100).toFixed(2)}`,
      );
    });

    if (seededVehicles.length !== vehicles.length) {
      throw new Error("Not all sample vehicles were confirmed in MongoDB.");
    }
  } catch (error) {
    console.error("Vehicle seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedVehicles();
