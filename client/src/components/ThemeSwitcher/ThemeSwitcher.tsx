import { Button, Dropdown } from 'antd';
import type { MenuProps } from 'antd';

import {
  Sun,
  Moon,
  Monitor,
  Check,
} from 'lucide-react';

import {
  useThemeStore,
  type ThemeMode,
} from '../../store/useThemeStore';

import './ThemeSwitcher.scss';

const THEMES = [
  {
    key: 'light',
    label: 'Светлая',
    icon: Sun,
  },
  {
    key: 'dark',
    label: 'Тёмная',
    icon: Moon,
  },
  {
    key: 'system',
    label: 'Системная',
    icon: Monitor,
  },
] as const;

export function ThemeSwitcher() {
  const mode = useThemeStore(
    (state) => state.mode
  );

  const setMode = useThemeStore(
    (state) => state.setMode
  );

  const activeTheme =
    THEMES.find((theme) => theme.key === mode)
    ?? THEMES[2];

  const ActiveIcon = activeTheme.icon;

  const items: MenuProps['items'] = THEMES.map(
    (theme) => {
      const Icon = theme.icon;

      return {
        key: theme.key,
        icon: <Icon size={16} />,

        label: (
          <span className="theme-switcher__option">
            <span>{theme.label}</span>

            {mode === theme.key && (
              <Check
                size={15}
                className="theme-switcher__check"
              />
            )}
          </span>
        ),
      };
    }
  );

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      menu={{
        items,
        selectable: true,
        selectedKeys: [mode],

        onClick: ({ key }) => {
          setMode(key as ThemeMode);
        },
      }}
    >
      <Button
        type="text"
        className="theme-switcher__trigger"
        icon={<ActiveIcon size={20} />}
        aria-label={
          `Тема оформления: ${activeTheme.label}`
        }
        title="Тема оформления"
      />
    </Dropdown>
  );
}