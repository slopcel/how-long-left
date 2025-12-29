export function calculateTimeLeft(birthday: Date, lifeExpectancy = 80) {
    const now = new Date();
    const deathDate = new Date(birthday);
    deathDate.setFullYear(deathDate.getFullYear() + lifeExpectancy);

    const msLeft = deathDate.getTime() - now.getTime();
    const secondsLeft = msLeft / 1000;
    const minutesLeft = secondsLeft / 60;
    const hoursLeft = minutesLeft / 60;
    const daysLeft = hoursLeft / 24;
    const weeksLeft = daysLeft / 7;
    const monthsLeft = daysLeft / 30.44;
    const yearsLeft = daysLeft / 365.25;

    return {
        summers: Math.floor(yearsLeft),
        weekends: Math.floor(weeksLeft),
        fullMoons: Math.floor(monthsLeft),
        hours: Math.floor(hoursLeft),
        sunrises: Math.floor(daysLeft),
        parentVisits: Math.floor(yearsLeft * 2),
        coffees: Math.floor(daysLeft * 2), // 2 per day
        books: Math.floor(monthsLeft),     // 1 per month
        meals: Math.floor(daysLeft * 3),
        heartbeats: Math.floor(secondsLeft * (70 / 60)), // avg 70 bpm (approx 1.16 per second)
        msLeft // Returning this for internal checks/animations if needed
    };
}
