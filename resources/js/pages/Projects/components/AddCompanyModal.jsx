import ActionButton from '@/components/ActionButton';
import { usePage } from '@inertiajs/react';
import { Button, Group, Modal, SimpleGrid, Stack, Text, TextInput } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconBuilding } from '@tabler/icons-react';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

export default function AddCompanyModal({ opened, initialName = '', onClose, onCreated }) {
  const { shared } = usePage().props;
  const nameInputRef = useRef(null);

  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    web: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (opened) {
      setValues({
        name: initialName || '',
        email: '',
        phone: '',
        web: '',
      });
      setErrors({});

      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);

      return () => clearTimeout(timer);
    }
  }, [opened, initialName]);

  const updateField = (field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleClose = () => {
    if (submitting) return;
    onClose();
  };

  const handleSubmit = async event => {
    event.preventDefault();
    event.stopPropagation();

    if (submitting) return;

    if (!values.name.trim()) {
      setErrors({ name: 'The company name field is required.' });
      nameInputRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim() || null,
        phone: values.phone.trim() || null,
        web: values.web.trim() || null,
        country_id: shared?.regional?.default_country_id || null,
        currency_id: shared?.regional?.default_currency_id || null,
      };

      const response = await axios.post(route('clients.companies.store'), payload, {
        headers: {
          Accept: 'application/json',
        },
      });

      notifications.show({
        title: 'Company created',
        message: response.data?.message || 'A new company was successfully created.',
        color: 'green',
      });

      onCreated(response.data.company);
      onClose();
    } catch (error) {
      if (error.response?.status === 422) {
        const validationErrors = error.response.data?.errors || {};
        const flattened = Object.fromEntries(
          Object.entries(validationErrors).map(([key, messages]) => [
            key,
            Array.isArray(messages) ? messages[0] : messages,
          ])
        );
        setErrors(flattened);
      } else {
        notifications.show({
          title: 'Unable to create company',
          message:
            error.response?.data?.message ||
            'An unexpected error occurred while creating the company.',
          color: 'red',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      size='md'
      radius='lg'
      title={
        <Group gap='xs'>
          <IconBuilding size={18} stroke={1.7} />
          <Text fw={600} fz={16}>
            Add New Company
          </Text>
        </Group>
      }
    >
      <form onSubmit={handleSubmit}>
        <Stack gap='md'>
          <Text size='xs' c='dimmed'>
            Create a client company and assign it directly to this project.
          </Text>

          <TextInput
            ref={nameInputRef}
            data-autofocus
            label='Company Name'
            placeholder='e.g. Acme Corporation'
            required
            value={values.name}
            onChange={e => updateField('name', e.target.value)}
            error={errors.name}
          />

          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing='md'>
            <TextInput
              label='Email'
              placeholder='contact@company.com'
              value={values.email}
              onChange={e => updateField('email', e.target.value)}
              error={errors.email}
            />

            <TextInput
              label='Phone Number'
              placeholder='+974 5555 0000'
              value={values.phone}
              onChange={e => updateField('phone', e.target.value)}
              error={errors.phone}
            />
          </SimpleGrid>

          <TextInput
            label='Website'
            placeholder='https://company.com (optional)'
            value={values.web}
            onChange={e => updateField('web', e.target.value)}
            error={errors.web}
          />

          <Group justify='flex-end' gap='sm' mt='xs'>
            <Button
              variant='default'
              radius='xl'
              size='sm'
              h={40}
              px={18}
              disabled={submitting}
              onClick={handleClose}
            >
              Cancel
            </Button>
            <ActionButton loading={submitting} disabled={submitting}>
              Save Company
            </ActionButton>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
