// patternModule.js
export const Dashboard = (() => {
  let speed = 0;
  let fuel = 100;

  return {
    getSpeed: () => speed,
    getFuel: () => fuel,
    updateSpeed: (newSpeed) => { speed = newSpeed; },
    updateFuel: (newFuel) => { fuel = newFuel; },
    reset: () => { speed = 0; fuel = 100; }
  };
})();
