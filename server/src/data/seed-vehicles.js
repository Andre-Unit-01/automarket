import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import Vehicle from "../models/vehicle.js";
import { getVehicleImage } from "../services/carImages.js";

// Local fallback image used when no Wikimedia image is found.
const DEFAULT_VEHICLE_IMAGE = "/vehicle-placeholder.svg";

// Generate unique 17-character demonstration VINs.
// These are placeholders, NOT real manufacturer VINs.
function createDemoVin(number) {
  return `SAMPLE${String(number).padStart(11, "0")}`;
}

const vehicles = [
  // --------------------------------------------------
  // CLASSIC AND PERFORMANCE VEHICLES (1969–2023)
  // --------------------------------------------------

  {
    year: 1969,
    make: "Chevrolet",
    model: "Camaro",
    trim: "Z/28",
    vin: createDemoVin(1),
    priceCents: 7499000,
    mileage: 54000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "An iconic American muscle car with classic styling, a powerful V8 engine, and a driver-focused interior.",
    dealerName: "Classic Motor Collection",
    status: "available",
  },
  {
    year: 1970,
    make: "Chevrolet",
    model: "Chevelle",
    trim: "SS",
    vin: createDemoVin(2),
    priceCents: 8999000,
    mileage: 47000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A highly recognizable muscle car featuring aggressive styling, strong V8 performance, and a classic American design.",
    dealerName: "Classic Motor Collection",
    status: "available",
  },
  {
    year: 1971,
    make: "Plymouth",
    model: "Barracuda",
    trim: "Cuda",
    vin: createDemoVin(3),
    priceCents: 7999000,
    mileage: 61000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A legendary American performance coupe with distinctive styling and a powerful muscle-car heritage.",
    dealerName: "Classic Motor Collection",
    status: "available",
  },
  {
    year: 1973,
    make: "Porsche",
    model: "911",
    trim: "Carrera RS",
    vin: createDemoVin(4),
    priceCents: 22999900,
    mileage: 38000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A classic rear-engine sports car known for lightweight construction, precise handling, and timeless Porsche design.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1977,
    make: "Pontiac",
    model: "Firebird",
    trim: "Trans Am",
    vin: createDemoVin(5),
    priceCents: 4999000,
    mileage: 65000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A classic American performance coupe with recognizable styling and a strong muscle-car following.",
    dealerName: "Classic Motor Collection",
    status: "available",
  },
  {
    year: 1981,
    make: "DeLorean",
    model: "DMC-12",
    trim: "Coupe",
    vin: createDemoVin(6),
    priceCents: 6999000,
    mileage: 32000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "An unmistakable sports car featuring stainless steel body panels and distinctive gull-wing doors.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1985,
    make: "Ferrari",
    model: "Testarossa",
    trim: "Coupe",
    vin: createDemoVin(7),
    priceCents: 13999900,
    mileage: 28000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "An iconic Italian exotic car featuring dramatic side intakes, wide rear bodywork, and a flat-12 engine.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1987,
    make: "Buick",
    model: "Regal",
    trim: "GNX",
    vin: createDemoVin(8),
    priceCents: 11999900,
    mileage: 19000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A rare turbocharged performance coupe with understated styling and a distinctive place in American automotive history.",
    dealerName: "Classic Motor Collection",
    status: "available",
  },
  {
    year: 1990,
    make: "Mazda",
    model: "MX-5 Miata",
    trim: "Base",
    vin: createDemoVin(9),
    priceCents: 1699000,
    mileage: 78000,
    condition: "used",
    bodyStyle: "Convertible",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A lightweight roadster built around responsive handling, an engaging manual transmission, and open-top driving.",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 1991,
    make: "Acura",
    model: "NSX",
    trim: "Base",
    vin: createDemoVin(10),
    priceCents: 8999000,
    mileage: 42000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A celebrated Japanese sports car combining exotic-car styling, precision engineering, and everyday usability.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1994,
    make: "Toyota",
    model: "Supra",
    trim: "Turbo",
    vin: createDemoVin(11),
    priceCents: 9999000,
    mileage: 51000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A highly sought-after Japanese sports car with turbocharged performance and substantial enthusiast appeal.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1995,
    make: "Nissan",
    model: "Skyline GT-R",
    trim: "R33",
    vin: createDemoVin(12),
    priceCents: 9499000,
    mileage: 46000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A legendary Japanese performance car featuring advanced all-wheel-drive engineering and turbocharged power.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1996,
    make: "Porsche",
    model: "911 Turbo",
    trim: "993",
    vin: createDemoVin(13),
    priceCents: 12999900,
    mileage: 39000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A classic air-cooled Porsche performance model with turbocharged power and distinctive rear-engine handling.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 1999,
    make: "BMW",
    model: "M3",
    trim: "E36",
    vin: createDemoVin(14),
    priceCents: 2999000,
    mileage: 69000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A classic BMW sport coupe offering balanced handling, engaging performance, and an enthusiast-oriented driving experience.",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 2001,
    make: "Ford",
    model: "Mustang",
    trim: "SVT Cobra",
    vin: createDemoVin(15),
    priceCents: 2499000,
    mileage: 57000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A high-performance Mustang featuring SVT performance heritage and unmistakable American styling.",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 2005,
    make: "Ford",
    model: "GT",
    trim: "Base",
    vin: createDemoVin(16),
    priceCents: 42999900,
    mileage: 12000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A modern supercar inspired by Ford's racing history, featuring dramatic styling and a supercharged V8 engine.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 2006,
    make: "Porsche",
    model: "Cayman",
    trim: "S",
    vin: createDemoVin(17),
    priceCents: 2999000,
    mileage: 49000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A mid-engine sports car offering precise steering, balanced handling, and an engaging driving experience.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 2008,
    make: "Nissan",
    model: "GT-R",
    trim: "Premium",
    vin: createDemoVin(18),
    priceCents: 4999000,
    mileage: 37000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A high-performance all-wheel-drive sports car engineered for rapid acceleration and impressive handling.",
    dealerName: "Prestige Auto Sales",
    status: "available",
  },
  {
    year: 2015,
    make: "Dodge",
    model: "Challenger",
    trim: "SRT Hellcat",
    vin: createDemoVin(19),
    priceCents: 4999000,
    mileage: 29000,
    condition: "used",
    bodyStyle: "Coupe",
    transmission: "Manual",
    fuelType: "Gasoline",
    description:
      "A supercharged American muscle car with aggressive styling, a powerful V8 engine, and impressive straight-line performance.",
    dealerName: "Metro Auto Group",
    status: "available",
  },
  {
    year: 2023,
    make: "Dodge",
    model: "Charger",
    trim: "SRT Hellcat",
    vin: createDemoVin(20),
    priceCents: 8249900,
    mileage: 8500,
    condition: "used",
    bodyStyle: "Sedan",
    transmission: "Automatic",
    fuelType: "Gasoline",
    description:
      "A high-performance four-door American muscle car featuring a supercharged HEMI V8, aggressive styling, and exceptional acceleration.",
    dealerName: "Metro Auto Group",
    status: "available",
  },

  // --------------------------------------------------
  // YOUR ORIGINAL 10 VEHICLES
  // Their original VINs are preserved to avoid duplicates.
  // --------------------------------------------------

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
    dealerName: "Metro Auto Group",
    status: "available",
  },
];

// Look up images and build database operations.
async function seedVehicles() {
  try {
    await connectDatabase();

    const operations = [];

    for (const vehicle of vehicles) {
      console.log(
        `Searching image: ${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      );

      let imageData = null;

      try {
        imageData = await getVehicleImage(vehicle);
      } catch (error) {
        console.error(
          `Image lookup failed for ${vehicle.make} ${vehicle.model}:`,
          error.message,
        );
      }

      // Preserve the existing image if no new image is found.
      const existingVehicle = await Vehicle.findOne({
        vin: vehicle.vin,
      }).select(
        "imageUrl imageTitle imageLicense imageLicenseUrl imageAuthor imageAttribution",
      );

      const imageUrl =
        imageData?.imageUrl ||
        existingVehicle?.imageUrl ||
        DEFAULT_VEHICLE_IMAGE;

      const { status, ...vehicleDetails } = vehicle;

      operations.push({
        updateOne: {
          filter: {
            vin: vehicle.vin,
          },

          update: {
            $set: {
              ...vehicleDetails,
              imageUrl,
              imageTitle:
                imageData?.imageTitle || existingVehicle?.imageTitle || null,
              imageLicense:
                imageData?.imageLicense ||
                existingVehicle?.imageLicense ||
                null,
              imageLicenseUrl:
                imageData?.imageLicenseUrl ||
                existingVehicle?.imageLicenseUrl ||
                null,
              imageAuthor:
                imageData?.imageAuthor || existingVehicle?.imageAuthor || null,
              imageAttribution:
                imageData?.imageAttribution ||
                existingVehicle?.imageAttribution ||
                null,
            },

            // Only assign status when inserting a new vehicle.
            $setOnInsert: {
              status,
            },
          },

          upsert: true,
        },
      });

      console.log(
        imageData
          ? `Image found for ${vehicle.make} ${vehicle.model}: ${imageData.imageTitle}`
          : `No new image found for ${vehicle.make} ${vehicle.model}.`,
      );
    }

    const result = await Vehicle.bulkWrite(operations);

    const seededVehicles = await Vehicle.find({
      vin: {
        $in: vehicles.map((vehicle) => vehicle.vin),
      },
    }).select("year make model vin priceCents status imageUrl");

    console.log("\nVehicle seeding completed.");
    console.log("--------------------------------");
    console.log(`Vehicles in seed list: ${vehicles.length}`);
    console.log(`Inserted: ${result.upsertedCount}`);
    console.log(`Updated: ${result.modifiedCount}`);
    console.log(`Matched existing records: ${result.matchedCount}`);
    console.log(`Confirmed in MongoDB: ${seededVehicles.length}`);
    console.log("--------------------------------\n");

    seededVehicles
      .sort((a, b) => a.year - b.year)
      .forEach((vehicle) => {
        console.log(
          `${vehicle.year} ${vehicle.make} ${vehicle.model} | ${vehicle.status} | ${vehicle.imageUrl}`,
        );
      });

    if (seededVehicles.length !== vehicles.length) {
      throw new Error(
        `Expected ${vehicles.length} vehicles, but confirmed ${seededVehicles.length}.`,
      );
    }

    console.log("\nAll 30 vehicles were confirmed in MongoDB.");
  } catch (error) {
    console.error("\nVehicle seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedVehicles();
