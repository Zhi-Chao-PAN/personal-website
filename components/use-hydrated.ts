import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// Keep initial HTML useful without scripting and reveal controls when ready.
export function useHydrated() {
  return useSyncExternalStore(subscribe, client, server);
}
