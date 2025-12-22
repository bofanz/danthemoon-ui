export const APP_TITLE = "Đan the Moon";
export enum Theme {
  XANH = "xanh",
  VANG = "vang",
  DEN = "den",
  DO = "do",
}
export const CAPSULE_CATEGORY_THEME_MAP: { [key: string]: string } = {
  Dictionary: Theme.XANH,
  Foods: Theme.VANG,
  Specials: Theme.DEN,
  Todos: Theme.DO,
};
