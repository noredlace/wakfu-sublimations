import { Header, HeaderName, HeaderNavigation, HeaderMenuItem, HeaderGlobalBar, HeaderGlobalAction } from "@carbon/react"
import { Asleep, Light } from "@carbon/icons-react"
import type { SublimationType } from "../App"
import type { ThemeMode } from "../theme"

interface HeaderComponentProps {
  activeTab: SublimationType
  onTabChange: (tab: SublimationType) => void
  themeMode: ThemeMode
  onToggleTheme: () => void
}

export default function HeaderComponent({ activeTab, onTabChange, themeMode, onToggleTheme }: HeaderComponentProps) {
    const themeToggleLabel = themeMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

    return (
        <Header aria-label="Wakfu Sublimations">
            <HeaderName prefix="Wakfu Sublimations">
            </HeaderName>
            <HeaderNavigation aria-label="Sublimation Types">
                <HeaderMenuItem
                    isCurrentPage={activeTab === 'regular'}
                    onClick={() => onTabChange('regular')}
                >
                    Sublimations
                </HeaderMenuItem>
                <HeaderMenuItem
                    isCurrentPage={activeTab === 'epic'}
                    onClick={() => onTabChange('epic')}
                >
                    Epic Sublimations
                </HeaderMenuItem>
                <HeaderMenuItem
                    isCurrentPage={activeTab === 'relic'}
                    onClick={() => onTabChange('relic')}
                >
                    Relic Sublimations
                </HeaderMenuItem>
            </HeaderNavigation>
            <HeaderGlobalBar>
                <HeaderGlobalAction
                    aria-label={themeToggleLabel}
                    tooltipAlignment="end"
                    onClick={onToggleTheme}
                >
                    {themeMode === 'dark' ? <Light size={20} /> : <Asleep size={20} />}
                </HeaderGlobalAction>
            </HeaderGlobalBar>
        </Header>
    )
}
