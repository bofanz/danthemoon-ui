import { createContext } from "react";

export const apiContextData = {
  dictApiHost: "https://v1lnvf2bqe.execute-api.eu-west-3.amazonaws.com/dev",
};

export const ApiContext = createContext<{
  dictApiHost: string;
}>(apiContextData);
