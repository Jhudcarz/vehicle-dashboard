// factoryModule.js
export function createVehicle(type, name) {
  if (type === 'car') {
    return { name, type, maxSpeed: 180, fuelUsage: 5 };
  }
  if (type === 'truck') {
    return { name, type, maxSpeed: 120, fuelUsage: 8 };
  }
  return { name, type: 'unknown', maxSpeed: 100, fuelUsage: 6 };
}
