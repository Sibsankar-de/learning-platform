function formatDateStr(mongoDateStr: string | Date | number) {
    /**
     * Convert a MongoDB ISO date string into separate formatted date and time strings.
     * 
     * @param mongoDateStr - A string representing a date in MongoDB ISO format (e.g., "2004-08-01T00:45:00Z")
     * @returns An object with two properties: 
     *          dateStr (e.g., "1 aug 2004") and timeStr (e.g., "12:45 AM")
     */
    const date = new Date(mongoDateStr);

    // Format date as "1 aug 2004"
    const day = date.getDate();
    const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    const dateStr = `${day} ${month} ${year}`;

    // Format time as "12:45 AM"
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours || 12; // Convert 0 to 12
    const timeStr = `${hours}:${minutes} ${ampm}`;

    return { dateStr, timeStr };
}

export { formatDateStr }