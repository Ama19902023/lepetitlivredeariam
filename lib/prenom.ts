export const supplement = 10;
export function validName(name:string) {
  return name.length <= 30 && /^\p{L}[\p{L}\p{M}]*(?:[ ’'\-]\p{L}[\p{L}\p{M}]*)*$/u.test(name);
}
