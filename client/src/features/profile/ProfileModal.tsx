
import { useEffect } from 'react';
import {
  Modal,
  Form,
  Input,
  DatePicker,
  Select,
  Typography,
} from 'antd';

import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

import { useAppStore } from '../../store/useAppStore';
import { NEWS_CATEGORIES } from '../../data/categories';
import { isValidBirthDate } from '../../utils/profile';
import type { NewsCategory } from '../../types';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

interface ProfileFormValues {
  name: string;
  birthDate: Dayjs;
  interests: NewsCategory[];
}

export function ProfileModal({
  open,
  onClose,
}: ProfileModalProps) {
  const [form] = Form.useForm<ProfileFormValues>();

  const profile = useAppStore((state) => state.profile);
  const setProfile = useAppStore((state) => state.setProfile);

  useEffect(() => {
    if (!open) return;

    form.resetFields();

    if (profile) {
      form.setFieldsValue({
        name: profile.name,
        birthDate: dayjs(profile.birthDate),
        interests: profile.interests,
      });
    }
  }, [open, profile, form]);

  const handleSave = (values: ProfileFormValues) => {
    setProfile({
      name: values.name.trim(),
      birthDate: values.birthDate.format('YYYY-MM-DD'),
      interests: values.interests,
    });

    onClose();
  };

  return (
    <Modal
      title={profile ? 'Настройки профиля' : 'Давайте познакомимся'}
      open={open}
      onCancel={profile ? onClose : undefined}
      closable={Boolean(profile)}
      maskClosable={Boolean(profile)}
      keyboard={Boolean(profile)}
      cancelButtonProps={{
        style: {
          display: profile ? undefined : 'none',
        },
      }}
      okText="Сохранить профиль"
      cancelText="Отмена"
      onOk={() => form.submit()}
      centered
      width={500}
    >
      <Typography.Paragraph type="secondary">
        Настройте персональное пространство под себя.
      </Typography.Paragraph>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        initialValues={{ interests: [] }}
      >
        <Form.Item
          name="name"
          label="Ваше имя"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите имя',
            },
            {
              max: 50,
              message: 'Не более 50 символов',
            },
          ]}
        >
          <Input
            placeholder="Как к вам обращаться?"
            maxLength={50}
          />
        </Form.Item>

        <Form.Item
          name="birthDate"
          label="Дата рождения"
          rules={[
            {
              required: true,
              message: 'Укажите дату рождения',
            },
            {
              validator: (_, value: Dayjs | undefined) => {
                if (!value) {
                  return Promise.resolve();
                }

                if (
                  !isValidBirthDate(
                    value.format('YYYY-MM-DD')
                  )
                ) {
                  return Promise.reject(
                    new Error('Некорректная дата рождения')
                  );
                }

                return Promise.resolve();
              },
            },
          ]}
        >
          <DatePicker
            format="DD.MM.YYYY"
            style={{ width: '100%' }}
            placeholder="Выберите дату"
            disabledDate={(date) =>
              date.isAfter(dayjs(), 'day') ||
              date.isBefore(
                dayjs().subtract(120, 'year'),
                'day'
              )
            }
          />
        </Form.Item>

        <Form.Item
          name="interests"
          label="Ваши интересы"
          extra="Используются для персонализации новостей"
          rules={[
            {
              required: true,
              type: 'array',
              min: 1,
              message: 'Выберите хотя бы один интерес',
            },
          ]}
        >
          <Select
            mode="multiple"
            placeholder="Выберите интересы"
            options={NEWS_CATEGORIES.map((category) => ({
              value: category.value,
              label: `${category.emoji} ${category.label}`,
            }))}
          />
        </Form.Item>
      </Form>

      <Typography.Text type="secondary">
        Ваш профиль хранится локально в браузере.
      </Typography.Text>
    </Modal>
  );
}
