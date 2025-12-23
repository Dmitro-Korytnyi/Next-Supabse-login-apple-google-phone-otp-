import prisma from "../../prisma/client";

// Export individual model accessors
export const Users = prisma.user;
export const Drivers = prisma.driver;
export const DriverLocations = prisma.driverLocation;
export const DriverImages = prisma.driverImages;

// Export the prisma client
export default prisma;
