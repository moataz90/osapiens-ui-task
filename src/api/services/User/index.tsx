import React, { createContext, useContext, useRef } from "react";

import Store from "./store";

/* 
CONTEXT / PROVIDER INIT
*/

const UserStoreContext = createContext<Store | null>(null);

export const StoreProvider: React.FC = (props) => {
  const { children } = props;
  const storeRef = useRef<Store | null>(null);

  if (!storeRef.current) {
    storeRef.current = new Store();
  }

  return (
    <UserStoreContext.Provider value={storeRef.current}>
      {children}
    </UserStoreContext.Provider>
  );
};

/* 
HOOK DEFINITION
*/

export const useUserStore = () => useContext(UserStoreContext);
