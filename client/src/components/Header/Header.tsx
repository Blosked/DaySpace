
import { Avatar, Button, Tooltip } from 'antd';
import { LayoutGrid, Settings, UserRound } from 'lucide-react';

import { useAppStore } from '../../store/useAppStore';

import './Header.scss';

interface HeaderProps {
  onProfileClick: () => void;
}

export function Header({
  onProfileClick,
}: HeaderProps) {
  const profile = useAppStore((state) => state.profile);

  return (
    <header className="app-header">
      <div className="app-header__container">
        <div className="app-header__brand">
          <div className="app-header__logo">
            <LayoutGrid size={22} />
          </div>

          <span className="app-header__name">
            DaySpace
          </span>
        </div>

        <div className="app-header__actions">
          <Tooltip title="Настройки профиля">
            <Button
              type="text"
              shape="circle"
              aria-label="Настройки профиля"
              icon={<Settings size={20} />}
              onClick={onProfileClick}
            />
          </Tooltip>

          <Button
            type="text"
            className="app-header__profile"
            onClick={onProfileClick}
            aria-label="Открыть профиль"
          >
            <Avatar
              size={36}
              style={{
                backgroundColor: '#eeebff',
                color: '#635bdb',
              }}
              icon={
                !profile
                  ? <UserRound size={18} />
                  : undefined
              }
            >
              {profile?.name.charAt(0).toUpperCase()}
            </Avatar>

            <span className="app-header__username">
              {profile?.name ?? 'Профиль'}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
