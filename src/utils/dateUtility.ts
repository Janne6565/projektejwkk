export const generateDatesForYear = (year: number) => {
  const currentDate = new Date(year, 0, 1);
  const dates: Date[] = [];
  while (currentDate.getFullYear() === year) {
    dates.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }
  return dates;
};

export const groupByWeek = (dates: Date[]) => {
  const groupedWeeks: Date[][] = [];
  let currentWeek: Date[] = [];
  console.log(dates);
  dates.forEach(date => {
    if (calculateWeekNumberOfDate(date) !== calculateWeekNumberOfDate(currentWeek[0])) {
      groupedWeeks.push(currentWeek);
      currentWeek = [date];
    } else {
      currentWeek.push(date);
    }
  });
  return groupedWeeks;
};

export const calculateWeekNumberOfDate = (date: Date) => {
  if (!date) return 0;
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const diff = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil(diff / 7);
};