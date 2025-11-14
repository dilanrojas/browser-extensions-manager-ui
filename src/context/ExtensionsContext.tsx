import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { extensionsData, type Extension } from '../lib/extensionsData';

export type FilterType = 'all' | 'active' | 'inactive';

interface ExtensionsContextType {
  extensions: Extension[]
  getFilteredExtensions: (filter: FilterType) => Extension[]
  toggleExtension: (name: string) => void
  removeExtension: (name: string) => void
}

const ExtensionsContext = createContext<ExtensionsContextType | undefined>(undefined)

export function ExtensionsProvider({ children }: { children: ReactNode }) {
  const [extensions, setExtensions] = useState<Extension[]>([]);

  useEffect(() => {
    setExtensions(extensionsData);
  }, []);

  const getFilteredExtensions = (filter: FilterType) => {
    if (filter === 'active') return extensions.filter((e) => e.isActive);
    if (filter === 'inactive') return extensions.filter((e) => !e.isActive);
    return extensions;
  }

  const toggleExtension = (name: string) => {
    setExtensions((prev) =>
      prev.map((ext) =>
        ext.name === name ? { ...ext, isActive: !ext.isActive } : ext
      )
    );
  };

  const removeExtension = (name: string) => {
    setExtensions((prev) => prev.filter((ext) => ext.name !== name));
  };

  return (
    <ExtensionsContext.Provider
      value={{ extensions, getFilteredExtensions, toggleExtension, removeExtension }}
    >
      {children}
    </ExtensionsContext.Provider>
  )
}

export function useExtensions() {
  const context = useContext(ExtensionsContext);
  if (!context) {
    throw new Error('useExtensions must be used within ExtensionsProvider');
  }
  return context;
}
