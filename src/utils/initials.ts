export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((part) => part.length > 0)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 3)
    .toUpperCase()
}
