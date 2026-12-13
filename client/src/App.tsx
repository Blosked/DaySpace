
import { useState } from 'react';
import { Button, ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';

import { ProfileModal } from './features/profile/ProfileModal';
import { useAppStore } from './store/useAppStore';
import {
  calculateAge,
  getZodiacSign,
} from './utils/profile';

import 'dayjs/locale/ru';

export default function App() {
  const profile = useAppStore((state) => state.profile);

  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          colorPrimary: '#635bdb',
          borderRadius: 10,
        },
      }}
    >
      <main style={{ padding: 32 }}>
        <h1>DaySpace</h1>

        {profile && (
          <>
            <h2>Привет, {profile.name}!</h2>

            <p>
              Возраст: {calculateAge(profile.birthDate)}
            </p>

            <p>
              Знак зодиака: {getZodiacSign(profile.birthDate)}
            </p>

            <p>
              Интересы: {profile.interests.join(', ')}
            </p>

            <Button
              type="primary"
              onClick={() => setProfileOpen(true)}
            >
              Редактировать профиль
            </Button>
          </>
        )}

        <ProfileModal
          open={!profile || profileOpen}
          onClose={() => setProfileOpen(false)}
        />
      </main>
    </ConfigProvider>
  );
}
