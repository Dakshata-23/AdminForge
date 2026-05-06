export type Size = "sm" | "md" | "lg";
export type Orientation = "horizontal" | "vertical";
export type AsyncState = "idle" | "loading" | "error" | "success";

export interface Option<TValue = string> {
  label: string;
  value: TValue;
}
