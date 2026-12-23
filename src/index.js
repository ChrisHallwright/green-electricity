import Papa from 'papaparse';

class HourlyKWs {
  constructor(date, kWsPerHr) {
    this.date = date;
    this.kWsPerHr = kWsPerHr;
  }
}

function sumReadings(readings) {
  const sum = readings.map(parseFloat).reduce((sum, r) => sum + r, 0);
  return Math.round(sum * 10000) / 10000;
}

const fileInp = document.querySelector('#usage_file');
fileInp.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) {
    console.log('failed');
    return;
  }

  const csv = await file.text();
  const parsed = Papa.parse(csv);

  const minsPerReading = parseInt(parsed.data[0][8]);
  const colsPerHour = 60 / minsPerReading;
  const colsPerDay = 24 * colsPerHour;

  const dayData = parsed.data[1];
  if (dayData[0] === '300') {
    const day = dayData[1];
    console.log(day)
    for (let i = 0; i < 24; i++) {
      const hrData = dayData.slice(
        2 + i * colsPerHour, 2 + (i + 1) * colsPerHour);
      console.log(i + 1, sumReadings(hrData))
    }
  }

});