import { getContextValue, setContextValue, subscribeContext } from "./context";

export const getTestContext = (name: string) => {
    return getContextValue(name);
}

export const setTestContext = <T>(name: string, value: T) => {
     setContextValue(name, value);
}

export const subscribeTestContext = <T>(name: string, callback: (value: T) => void) => {
    return subscribeContext<T>(name, callback);
}