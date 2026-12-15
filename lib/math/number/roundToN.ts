function roundToN(num: number, places: number) {
  return +(Math.round(+(num + `e+${places}`)) + `e-${places}`);
}

export default roundToN;
