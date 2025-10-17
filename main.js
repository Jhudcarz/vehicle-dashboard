
// main.js
import { registerButtonEvent } from './utils/eventModule.js';
import { increaseSpeed, decreaseFuel } from './utils/compositionModule.js';
import { Dashboard } from './utils/patternModule.js';
import { createVehicle } from './utils/factoryModule.js';
import { EventEmitter } from './utils/observerModule.js';

// Create event bus and vehicle
const eventBus = new EventEmitter();
const myVehicle = createVehicle('car', 'Toyota');

// Cache DOM elements
const status = document.getElementById('status');
const speedFill = document.getElementById('speed-fill');
const fuelFill = document.getElementById('fuel-fill');
const btnStart = document.getElementById('btnStart');
const btnAccelerate = document.getElementById('btnAccelerate');
const btnStop = document.getElementById('btnStop');

// Event listeners via EventEmitter
eventBus.on('statusUpdate', (text) => {
  status.textContent = text;
});

eventBus.on('updateUI', ({ speed, fuel }) => {
  speedFill.style.width = `${speed}%`;
  fuelFill.style.width = `${fuel}%`;
});

// Register button events
registerButtonEvent('btnStart', () => {
  Dashboard.reset();
  btnStart.disabled = true;
  btnAccelerate.disabled = false;
  btnStop.disabled = false;
  eventBus.emit('statusUpdate', `${myVehicle.name} started! Fuel: 100%`);
  eventBus.emit('updateUI', { speed: 0, fuel: 100 });
});

registerButtonEvent('btnAccelerate', () => {
  let newSpeed = increaseSpeed(Dashboard.getSpeed(), 10);
  let newFuel = decreaseFuel(Dashboard.getFuel(), myVehicle.fuelUsage);
  if (newFuel < 0) newFuel = 0;
  if (newSpeed > myVehicle.maxSpeed) newSpeed = myVehicle.maxSpeed;

  Dashboard.updateSpeed(newSpeed);
  Dashboard.updateFuel(newFuel);

  eventBus.emit('statusUpdate', `Speed: ${newSpeed} km/h | Fuel: ${newFuel}%`);
  eventBus.emit('updateUI', { speed: newSpeed / 2, fuel: newFuel });

  if (newFuel <= 0) {
    eventBus.emit('statusUpdate', `Fuel empty! Please stop.`);
    btnAccelerate.disabled = true;
  }
});

registerButtonEvent('btnStop', () => {
  Dashboard.reset();
  btnStart.disabled = false;
  btnAccelerate.disabled = true;
  btnStop.disabled = true;
  eventBus.emit('statusUpdate', `${myVehicle.name} stopped.`);
  eventBus.emit('updateUI', { speed: 0, fuel: 100 });
});
