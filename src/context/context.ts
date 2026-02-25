// Global Context - đơn giản với function

type Listener<T> = (value: T) => void;
type Unsubscribe = () => void;

// Store data
const stores: Record<string, { value: unknown; listeners: Set<Listener<unknown>> }> = {};

// Create or get context
export function createContext<T>(name: string, initialValue: T): void {
    if (!stores[name]) {
        stores[name] = {
            value: initialValue,
            listeners: new Set(),
        };
    }
}


export type listeners<T> = (value: T) => void;

const store: Record<string, { value: unknown; listeners: Set<Listener<unknown>> }> =  {};

export const createContext1 = <T>(name: string, initialValue: T) => {
    if(!store[name]){
        store[name] = {
            value: initialValue,
            listeners: new Set(),
        }
    }
}

export const getContextValue1 = <T>(name: string) => {
    return store[name].value as T;
}

export const setContextValue1 = <T>(name: string, value: T) => {
 if(!store[name]){
    store[name] = {
        value,
        listeners: new Set(),
    }
 }else{
    store[name].value = value;
    store[name].listeners.forEach((listener) => listener(value));
 }
}

export const subscribe = (name: string, callback: (value: unknown) => void) => {
    if(!store[name]){
        store[name] = {
            value: undefined,
            listeners: new Set(),
        }

        return
    }
    store[name].listeners.add(callback);

    return () => {
        store[name].listeners.delete(callback);
    }
}

// Get value
export function getContextValue<T>(name: string): T | undefined {
    return stores[name]?.value as T | undefined;
}

// Set value
export function setContextValue<T>(name: string, value: T): void {
    if (!stores[name]) {
        stores[name] = {
            value: value as T,
            listeners: new Set(),
        };
    } else {
        stores[name].value = value as T;
        // Notify all listeners
        stores[name].listeners.forEach((listener) => listener(value));
    }
}



// Subscribe to changes
export function subscribeContext<T>(name: string, listener: Listener<T>): Unsubscribe {
    if (!stores[name]) {
        stores[name] = {
            value: undefined,
            listeners: new Set(),
        };
    }

    stores[name].listeners.add(listener as Listener<unknown>);

    // Return unsubscribe function
    return () => {
        stores[name].listeners.delete(listener as Listener<unknown>);
    };
}
