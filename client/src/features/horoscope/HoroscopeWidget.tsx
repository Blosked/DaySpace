
import { Empty } from 'antd';
import { MoonStar } from 'lucide-react';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';

import {
  HOROSCOPES,
  ZODIAC_SYMBOLS,
} from '../../data/horoscopes';

import { getZodiacSign } from '../../utils/profile';
import { getDailyItem } from '../../utils/daily';

import './HoroscopeWidget.scss';

export function HoroscopeWidget() {
  const profile = useAppStore(
    (state) => state.profile
  );

  const selectedDate = useAppStore(
    (state) => state.selectedDate
  );

  const zodiac = profile
    ? getZodiacSign(profile.birthDate)
    : null;

  const horoscope = zodiac
    ? getDailyItem(
        HOROSCOPES,
        `horoscope:${zodiac}:${selectedDate}`
      )
    : null;

  return (
    <Widget
      title="Гороскоп"
      icon={<MoonStar />}
      className="dashboard__horoscope"
    >
      {zodiac && horoscope ? (
        <div className="horoscope-widget">
          <div className="horoscope-widget__sign">
            <div className="horoscope-widget__symbol">
              {ZODIAC_SYMBOLS[zodiac]}
            </div>

            <div>
              <h3>{zodiac}</h3>

              <span>
                Гороскоп на выбранный день
              </span>
            </div>
          </div>

          <p className="horoscope-widget__text">
            {horoscope}
          </p>

          <p className="horoscope-widget__disclaimer">
            Развлекательный контент.
            Не является реальным прогнозом.
          </p>
        </div>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Укажите дату рождения в профиле"
        />
      )}
    </Widget>
  );
}
