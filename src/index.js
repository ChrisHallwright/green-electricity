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
    console.log('no file chosen');
    return;
  }

  const csv = await file.text();
  const parsed = Papa.parse(csv);

  const minsPerReading = parseInt(parsed.data[0][8]);
  const colsPerHour = 60 / minsPerReading;
  const colsPerDay = 24 * colsPerHour;

  parsed.data.slice(708, 738).forEach(dayData => {
    let hrsUsage = [];
    if (dayData[0] === '300') {
      const day = dayData[1];
      for (let i = 0; i < 24; i++) {
        const hrData = dayData.slice(
          2 + i * colsPerHour, 2 + (i + 1) * colsPerHour);
        hrsUsage.push({ 'hr': i, 'kWh': sumReadings(hrData) });
      }
      let fourHrs = [], tot;
      for (let i = 0; i < 6; i++) {
        tot = 0;
        for (let j = 0; j < 4; j++) {
          tot += parseFloat(hrsUsage[i * 4 + j].kWh)
        }
        fourHrs.push(tot);
      }
      fourHrs = fourHrs.map(tot => Math.round(tot * 100) / 100);
      console.log(day, fourHrs[0], fourHrs[1], fourHrs[2], fourHrs[3], fourHrs[4], fourHrs[5])
    }
  });


});