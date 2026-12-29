// Date ko YYYY-MM-DD format mein convert karna

export function formatDate(date = new Date()) {

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


// Today's Date

export function getToday() {

  return formatDate(new Date());
}


// Date mein days add ya subtract karna

export function addDays(date, days) {

  const newDate = new Date(date);

  newDate.setDate(newDate.getDate() + days);

  return newDate;
}


// Current Week - Monday to Sunday

export function getWeekDates(date = new Date()) {

  const currentDate = new Date(date);

  const day = currentDate.getDay();

  const difference = day === 0 ? -6 : 1 - day;

  const monday = addDays(currentDate, difference);

  const weekDates = [];

  for (let i = 0; i < 7; i++) {

    const weekDay = addDays(monday, i);

    weekDates.push({
      date: formatDate(weekDay),

      day: weekDay.toLocaleDateString("en-US", {
        weekday: "short",
      }),

      dayNumber: weekDay.getDate(),

      isToday: formatDate(weekDay) === getToday(),
    });
  }

  return weekDates;
}


// Previous Week

export function getPreviousWeek(date) {

  return addDays(date, -7);
}


// Next Week

export function getNextWeek(date) {

  return addDays(date, 7);
}


// Last 7, 30 or Custom Days

export function getLastDays(days) {

  const dates = [];

  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {

    const date = addDays(today, -i);

    dates.push(formatDate(date));
  }

  return dates;
}


// Dashboard Date Heading

export function getFullDate(date = new Date()) {

  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}


// Future Date Check

export function isFutureDate(date) {

  return date > getToday();
}


// Check Today's Date

export function isToday(date) {

  return date === getToday();
}