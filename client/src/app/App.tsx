import { theme } from 'antd';
import { useTheme } from '../hooks/useTheme';
import { useState } from 'react';
import { App as AntApp, ConfigProvider, Empty, Tag } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import dayjs from 'dayjs';
import { UserRound } from 'lucide-react';
import { AnalyticsWidget } from '../features/analytics/AnalyticsWidget';
import { Header } from '../components/Header/Header';
import { Widget } from '../components/Widget/Widget';
import { ProfileModal } from '../features/profile/ProfileModal';
import { CalendarWidget } from '../features/calendar/CalendarWidget';
import { HabitsWidget } from '../features/habits/HabitsWidget';
import { AffirmationWidget } from '../features/affirmation/AffirmationWidget';
import { HoroscopeWidget } from '../features/horoscope/HoroscopeWidget';
import { TarotWidget } from '../features/tarot/TarotWidget';
import { DiceWidget } from '../features/dice/DiceWidget';
import { NewsWidget } from '../features/news/NewsWidget';

import { NEWS_CATEGORIES } from '../data/categories';
import { useAppStore } from '../store/useAppStore';

import {
  calculateAge,
  getZodiacSign,
} from '../utils/profile';

import 'dayjs/locale/ru';
import '../styles/dashboard.scss';

dayjs.locale('ru');

export default function App() {
  const profile = useAppStore((state) => state.profile);

  const [profileOpen, setProfileOpen] = useState(false);
  const { isDark } = useTheme();
  
  return (
<ConfigProvider
  locale={ruRU}
  theme={{
    algorithm: isDark
      ? theme.darkAlgorithm
      : theme.defaultAlgorithm,

    token: {
      colorPrimary: isDark
        ? '#a59cff'
        : '#635bdb',

      colorBgContainer: isDark
        ? '#1c1c2a'
        : '#ffffff',

      colorBgElevated: isDark
        ? '#252536'
        : '#ffffff',

      colorText: isDark
        ? '#eeeef5'
        : '#24243a',

      colorTextSecondary: isDark
        ? '#a2a2b8'
        : '#717184',

      colorBorder: isDark
        ? '#303042'
        : '#e9e9f0',

      borderRadius: 10,

      fontFamily:
        'Inter, Segoe UI, sans-serif',
    },
  }}
>
      <AntApp>
        <Header
          onProfileClick={() => setProfileOpen(true)}
        />

        <main className="dashboard">
          <section className="dashboard__welcome">
            <h1 className="dashboard__title">
              {profile
                ? `Привет, ${profile.name}! 👋`
                : 'Добро пожаловать! 👋'}
            </h1>

            <p className="dashboard__description">
              Твоё личное пространство на каждый день
            </p>

            <p className="dashboard__date">
              {dayjs().format('dddd, D MMMM YYYY')}
            </p>
          </section>

          <div className="dashboard__grid">
            <Widget
              title="Мой профиль"
              icon={<UserRound />}
              className="dashboard__profile"
            >
              {profile ? (
                <div className="profile-summary">
                  <h3 className="profile-summary__name">
                    {profile.name}
                  </h3>

                  <div className="profile-summary__details">
                    <p>
                      Возраст: {calculateAge(profile.birthDate)}
                    </p>

                    <p>
                      Знак зодиака: {getZodiacSign(profile.birthDate)}
                    </p>
                  </div>

                  <h3>Мои интересы</h3>

                  <div className="profile-summary__interests">
                    {profile.interests.map((interest) => {
                      const category = NEWS_CATEGORIES.find(
                        (item) => item.value === interest
                      );

                      return (
                        <Tag key={interest} color="purple">
                          {category?.emoji}{' '}
                          {category?.label ?? interest}
                        </Tag>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <Empty description="Заполните профиль" />
              )}
            </Widget>

            <CalendarWidget />
            <HabitsWidget />
            <AffirmationWidget />
            <HoroscopeWidget />
            <TarotWidget />
            <DiceWidget />
            <AnalyticsWidget />
            <NewsWidget />
          </div>

          <footer className="dashboard__footer">
            DaySpace © {dayjs().year()} — Твоё личное пространство
          </footer>
        </main>

        <ProfileModal
          open={!profile || profileOpen}
          onClose={() => setProfileOpen(false)}
        />
      </AntApp>
    </ConfigProvider>
  );
}
