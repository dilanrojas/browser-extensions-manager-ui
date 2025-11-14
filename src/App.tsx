import Header from "./components/Header/Header.tsx"
import ExtensionList from "./components/ExtensionsList/ExtensionList.tsx"
import { ExtensionsProvider } from "./context/ExtensionsContext.tsx"
import { ThemeProvider } from "./context/ThemeContext.tsx"

export default function App() {
  return (
    <>
      <ThemeProvider>
        <ExtensionsProvider>
          <main className="wrapper">
            <Header />
            <ExtensionList />
          </main>
        </ExtensionsProvider>
      </ThemeProvider>
    </>
  )
}
