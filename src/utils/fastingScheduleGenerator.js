const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function addHours(date, hours) {
  return new Date(date.getTime() + hours * 60 * 60 * 1000)
}

function combineDateTime(dateStr, timeStr) {
  return new Date(`${dateStr}T${timeStr}`)
}

function endOfDay(dateStr) {
  return new Date(`${dateStr}T23:59:59`)
}

export function formatScheduleDateTime(date) {
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

function formatIcsDate(date) {
  const pad = (n) => String(n).padStart(2, '0')
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  )
}

function createEntry(type, start, end) {
  const title = type === 'fasting' ? 'Fasting Period' : 'Eating Period'
  return {
    type,
    title,
    start,
    end,
    label: `${formatScheduleDateTime(start)} to ${formatScheduleDateTime(end)}`,
  }
}

function generateDailyIF(fastingHours, startDate, endDate, startTime) {
  const eatingHours = 24 - fastingHours
  const entries = []
  let fastStart = combineDateTime(startDate, startTime)
  const rangeEnd = endOfDay(endDate)

  while (fastStart <= rangeEnd) {
    const fastEnd = addHours(fastStart, fastingHours)
    entries.push(createEntry('fasting', fastStart, fastEnd))

    const eatEnd = addHours(fastEnd, eatingHours)
    if (fastEnd <= rangeEnd) {
      entries.push(createEntry('eating', fastEnd, eatEnd))
    }

    fastStart = addHours(fastStart, 24)
  }

  return entries
}

function generateAlternateDay(fastingHours, startDate, endDate, startTime) {
  const entries = []
  let cursor = combineDateTime(startDate, startTime)
  const rangeEnd = endOfDay(endDate)
  let isFastDay = true

  while (cursor <= rangeEnd) {
    if (isFastDay) {
      const fastEnd = addHours(cursor, Math.min(fastingHours, 24))
      entries.push(createEntry('fasting', cursor, fastEnd))
      cursor = addHours(cursor, 24)
    } else {
      const eatEnd = addHours(cursor, 24)
      entries.push(createEntry('eating', cursor, eatEnd))
      cursor = addHours(cursor, 24)
    }
    isFastDay = !isFastDay
  }

  return entries
}

function generateExtended(fastingHours, startDate, startTime) {
  const fastStart = combineDateTime(startDate, startTime)
  const fastEnd = addHours(fastStart, fastingHours)
  return [createEntry('fasting', fastStart, fastEnd)]
}

function generate52(fastingDays, startDate, endDate, startTime) {
  const entries = []
  const selectedDays = new Set(fastingDays.map((d) => DAY_NAMES.indexOf(d)))
  let cursor = combineDateTime(startDate, startTime)
  const rangeEnd = endOfDay(endDate)

  while (cursor <= rangeEnd) {
    const dayIndex = cursor.getDay()
    if (selectedDays.has(dayIndex)) {
      const fastEnd = addHours(cursor, 24)
      entries.push(createEntry('fasting', cursor, fastEnd))
    } else {
      const eatEnd = addHours(cursor, 24)
      entries.push(createEntry('eating', cursor, eatEnd))
    }
    cursor = addHours(cursor, 24)
  }

  return entries
}

function calcSummary(entries, fastingType, fastingHours) {
  const totalFastingHours = entries
    .filter((e) => e.type === 'fasting')
    .reduce((sum, e) => sum + (e.end - e.start) / (1000 * 60 * 60), 0)

  const fastingDays = new Set(
    entries.filter((e) => e.type === 'fasting').map((e) => e.start.toDateString()),
  ).size

  let dailyAverage = fastingHours
  if (fastingType === 'extended') {
    dailyAverage = Math.round(totalFastingHours)
  } else if (fastingDays > 0) {
    dailyAverage = Math.round(totalFastingHours / fastingDays)
  }

  return {
    totalFastingHours: Math.round(totalFastingHours),
    dailyAverage,
  }
}

export function generateFastingSchedule({
  fastingType,
  fastingWindow,
  startDate,
  endDate,
  startTime,
  fastingDays = [],
}) {
  const fastingHours = Number(fastingWindow)
  let entries = []

  switch (fastingType) {
    case 'alternate':
      entries = generateAlternateDay(fastingHours, startDate, endDate, startTime)
      break
    case 'extended':
      entries = generateExtended(fastingHours, startDate, startTime)
      break
    case '52':
      entries = generate52(fastingDays, startDate, endDate, startTime)
      break
    case 'daily':
    default:
      entries = generateDailyIF(fastingHours, startDate, endDate, startTime)
      break
  }

  const summary = calcSummary(entries, fastingType, fastingHours)

  return {
    ...summary,
    entries,
  }
}

export function downloadScheduleIcs(entries, filename = 'fasting-schedule.ics') {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Autophagy FastTrack//Fasting Schedule//EN',
    'CALSCALE:GREGORIAN',
  ]

  entries.forEach((entry, i) => {
    lines.push('BEGIN:VEVENT')
    lines.push(`UID:fast-${i}-${entry.start.getTime()}@autophagyfasttrack`)
    lines.push(`DTSTART:${formatIcsDate(entry.start)}`)
    lines.push(`DTEND:${formatIcsDate(entry.end)}`)
    lines.push(`SUMMARY:${entry.title}`)
    lines.push(`DESCRIPTION:${entry.label}`)
    lines.push('END:VEVENT')
  })

  lines.push('END:VCALENDAR')

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export { DAY_NAMES }
