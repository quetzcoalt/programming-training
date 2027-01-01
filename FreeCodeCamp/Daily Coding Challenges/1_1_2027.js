function resolutionStreak(days) {
  const goal_steps = 10000
  const goal_screen_time = 120
  const goal_pages = 5

  let days_count = 0

  for (let day of days) {
    if (day[0] < goal_steps | day[1] > goal_screen_time | day[2] < goal_pages) {
      return "Resolution failed on day " + (days_count + 1) + ": " + days_count + " day streak."
    }

    days_count += 1
  }

  return "Resolution on track: " + days_count + " day streak.";
}
