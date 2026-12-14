
import { Avatar, Tooltip } from 'antd';

import {
  LayoutGrid,
  ChevronDown,
  UserRound,
} from 'lucide-react';

import { useAppStore } from '../../store/useAppStore';

import { ThemeSwitcher } from '../ThemeSwitcher/ThemeSwitcher';

import './Header.scss';

interface HeaderProps {
  onProfileClick: () => void;
}

export function Header({
  onProfileClick,
}: HeaderProps) {
  const profile = useAppStore(
    (state) => state.profile
  );

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__brand">
          <div className="header__logo">
            <LayoutGrid size={22} />
          </div>

          <span className="header__brand-name">
            DaySpace
          </span>
        </div>

        <div className="header__actions">
          <ThemeSwitcher />

          <div className="header__separator" />

          <Tooltip title="Редактировать профиль">
            <button
              type="button"
              className="header__profile"
              onClick={onProfileClick}
              aria-label="Редактировать профиль"
            >
              <Avatar
                size={36}
                className="header__avatar"
                icon={
                  !profile
                    ? <UserRound size={18} />
                    : undefined
                }
              >
                {profile?.name
                  .charAt(0)
                  .toUpperCase()}
              </Avatar>

              <span className="header__username">
                {profile?.name ?? 'Мой профиль'}
              </span>

              <ChevronDown
                size={16}
                className="header__chevron"
              />
            </button>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
