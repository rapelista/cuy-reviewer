export type ParamValueType = string | number | boolean | string[] | number[];

export type ParamsType = Record<string, ParamValueType>;

export type RouteMatcher = {
  pathname: string;
  exact: boolean;
};
