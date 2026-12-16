export type ClassValue = string | false | null | undefined;

/** Join conditional class names without adding a dependency. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}
