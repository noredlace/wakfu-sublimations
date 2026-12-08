import { Content, Grid, Column, Theme } from '@carbon/react'
import { useState } from 'react'
import './App.css'
import HeaderComponent from './components/HeaderComponent'
import TableComponent from './components/TableComponent'
import { CARBON_THEMES, useThemeMode } from './theme'

export type SublimationType = 'regular' | 'epic' | 'relic'

function App() {
  const [activeTab, setActiveTab] = useState<SublimationType>('regular')
  const [themeMode, toggleTheme] = useThemeMode()

  return (
    <Theme theme={CARBON_THEMES[themeMode]}>
      <HeaderComponent
        activeTab={activeTab}
        onTabChange={setActiveTab}
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
      />
      <Content>
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <TableComponent activeTab={activeTab} />
          </Column>
        </Grid>
      </Content>
    </Theme>
  )
}

export default App
