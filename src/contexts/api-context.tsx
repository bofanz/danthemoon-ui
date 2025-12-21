import { createContext } from "react";

export const apiContextData = {
  apiHost: "https://api.danthemoon.com",
  filesApiHost: "https://files.danthemoon.com",
};

export const ApiContext = createContext<{
  apiHost: string;
  filesApiHost: string;
}>(apiContextData);
