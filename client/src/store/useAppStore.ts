
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import dayjs from 'dayjs';
import { TAROT_CARDS } from '../data/tarot';
import {
  isFutureDate,
  isHabitActiveOnDate,
} from '../utils/habits';

import type {
  UserProfile,
  Habit,
  HabitCompletion,
  DailyActivity,
  NewsFeedback,
  NewsCategory,
} from '../types';

interface AppState {
  // State
  profile: UserProfile | null;
  selectedDate: string;
  habits: Habit[];
  habitCompletions: HabitCompletion[];
  dailyActivities: Record<string, DailyActivity>;
  newsFeedback: Record<string, NewsFeedback>;

  // Profile
  setProfile: (profile: UserProfile) => void;
  setInterests: (interests: NewsCategory[]) => void;

  // Calendar
  setSelectedDate: (date: string) => void;

  // Habits
  addHabit: (title: string) => void;
  archiveHabit: (habitId: string) => void;
  toggleHabit: (habitId: string, date: string) => void;

  // Entertainment
  setTarotCard: (date: string, cardId: string) => void;
  setDiceRoll: (date: string, value: number) => void;

  // News adaptation
  setNewsFeedback: (
    articleId: string,
    category: NewsCategory,
    value: 1 | -1
  ) => void;

  resetAdaptation: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      profile: null,
      selectedDate: dayjs().format('YYYY-MM-DD'),
      habits: [],
      habitCompletions: [],
      dailyActivities: {},
      newsFeedback: {},

      // Profile
      setProfile: (profile) => set({ profile }),

      setInterests: (interests) =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, interests }
            : null,
        })),

      // Calendar
      setSelectedDate: (selectedDate) =>
        set({ selectedDate }),

      // Habits

    addHabit: (title) =>
    set((state) => {
        const normalizedTitle = title.trim();

        if (
        !normalizedTitle ||
        normalizedTitle.length > 80
        ) {
        return state;
        }

        const duplicate = state.habits.some(
        (habit) =>
            !habit.archivedAt &&
            habit.title.toLowerCase() ===
            normalizedTitle.toLowerCase()
        );

        if (duplicate) {
        return state;
        }

        return {
        habits: [
            ...state.habits,
            {
            id: crypto.randomUUID(),
            title: normalizedTitle,
            createdAt: dayjs().format('YYYY-MM-DD'),
            },
        ],
        };
    }),



        archiveHabit: (habitId) =>
        set((state) => ({
            habits: state.habits.map((habit) =>
            habit.id === habitId && !habit.archivedAt
                ? {
                    ...habit,
                    archivedAt: dayjs().format('YYYY-MM-DD'),
                }
                : habit
            ),
        })),


        //toggleHabit
        toggleHabit: (habitId, date) =>
        set((state) => {
            const habit = state.habits.find(
            (item) => item.id === habitId
            );

            if (
            !habit ||
            isFutureDate(date) ||
            !isHabitActiveOnDate(habit, date)
            ) {
            return state;
            }

            const existing = state.habitCompletions.find(
            (item) =>
                item.habitId === habitId &&
                item.date === date
            );

            if (existing) {
            return {
                habitCompletions:
                state.habitCompletions.map((item) =>
                    item.habitId === habitId &&
                    item.date === date
                    ? {
                        ...item,
                        completed: !item.completed,
                        }
                    : item
                ),
            };
            }

            return {
            habitCompletions: [
                ...state.habitCompletions,
                {
                habitId,
                date,
                completed: true,
                },
            ],
            };
        }),


      // Entertainment


        setTarotCard: (date, cardId) =>
        set((state) => {
            const activity = state.dailyActivities[date];

            const validCard = TAROT_CARDS.some(
            (card) => card.id === cardId
            );

            if (
            activity?.tarotCardId ||
            isFutureDate(date) ||
            !validCard
            ) {
            return state;
            }

            return {
            dailyActivities: {
                ...state.dailyActivities,
                [date]: {
                ...activity,
                date,
                tarotCardId: cardId,
                },
            },
            };
        }),




        setDiceRoll: (date, value) =>
        set((state) => {
            const activity = state.dailyActivities[date];

            if (
            activity?.diceRoll !== undefined ||
            isFutureDate(date) ||
            !Number.isInteger(value) ||
            value < 1 ||
            value > 6
            ) {
            return state;
            }

            return {
            dailyActivities: {
                ...state.dailyActivities,
                [date]: {
                ...activity,
                date,
                diceRoll: value,
                },
            },
            };
        }),


      // News adaptation
      setNewsFeedback: (articleId, category, value) =>
        set((state) => {
        const feedback = { ...state.newsFeedback };
        const existing = feedback[articleId];
            if (existing?.value === value) {
                delete feedback[articleId];
            } else {
                feedback[articleId] = {
                    articleId,
                    category,
                    value,
                    createdAt: new Date().toISOString(),
                };
                    }

          return { newsFeedback: feedback };
        }),

      resetAdaptation: () => set({ newsFeedback: {} }),
    }),
    {
      name: 'dayspace-storage',
      version: 1,

      partialize: (state) => ({
        profile: state.profile,
        selectedDate: state.selectedDate,
        habits: state.habits,
        habitCompletions: state.habitCompletions,
        dailyActivities: state.dailyActivities,
        newsFeedback: state.newsFeedback,
      }),
    }
  )
);
