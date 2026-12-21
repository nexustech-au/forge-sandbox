/** Says hello to someone, or uses another greeting if you give one. */
export function hello(name: string, greeting = "Hello"): string {
  return `${greeting}, ${name}.`;
}
