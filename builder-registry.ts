import type { RegisteredComponent } from "@builder.io/sdk-react-nextjs";
import { AuthPanel } from "./components/AuthPanel";

export const builderComponents: RegisteredComponent[] = [
  {
    name: "AuthPanel",
    component: AuthPanel,
    inputs: [],
    isRSC: false,
  },
];

