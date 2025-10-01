// course key generation utility
// This function generates a unique key for a course based on its name.
export const generateContentKey = (courseName: string): string => {
    // Normalize the course name to lower case and replace spaces with hyphens
    return courseName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric characters except spaces and hyphens
        .replace(/\s+/g, '-') // Replace spaces with hyphens
}