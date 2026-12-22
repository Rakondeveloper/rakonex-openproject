import ActionButton from '@/components/ActionButton';
import useForm from '@/hooks/useForm';
import ContainerBox from '@/layouts/ContainerBox';
import Layout from '@/layouts/MainLayout';
import { getInitials } from '@/utils/user';
import { usePage } from '@inertiajs/react';
import {
  Anchor,
  Avatar,
  Box,
  Divider,
  FileInput,
  Group,
  PasswordInput,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';

const ProfileIndex = () => {
  const { user } = usePage().props;

  const [form, submit, updateValue] = useForm('post', route('account.profile.update', user.id), {
    _method: 'put',
    avatar: null,
    job_title: user.job_title,
    name: user.name,
    phone: user.phone || '',
    email: user.email,
    password: '',
    password_confirmation: '',
  });

  return (
    <Box className='wl-form-shell'>
      <Box mb='lg'>
        <Title order={1}>My Profile</Title>
        <Text
          size='sm'
          c='dimmed'
          mt={4}
        >
          Manage your personal details, avatar, and account password.
        </Text>
      </Box>

      <ContainerBox>
        <form onSubmit={e => submit(e, { forceFormData: true })}>
          <Stack gap='xl'>
            <Group
              align='center'
              gap='lg'
              wrap='wrap'
              p='md'
              style={{
                backgroundColor: 'var(--wl-stone-100)',
                borderRadius: 'var(--wl-radius-task)',
              }}
            >
              <Avatar
                src={
                  form.data.avatar === null ? user.avatar : URL.createObjectURL(form.data.avatar)
                }
                size={84}
                radius='xl'
                color='blue'
              >
                {getInitials(form.data.name)}
              </Avatar>
              <Box style={{ flex: 1, minWidth: 240 }}>
                <FileInput
                  label='Profile image'
                  placeholder='Choose image (PNG or JPG)'
                  accept='image/png,image/jpeg'
                  onChange={image => updateValue('avatar', image)}
                  clearable
                  error={form.errors.avatar}
                />
                <Text
                  size='xs'
                  c='dimmed'
                  mt={6}
                >
                  If no image is uploaded we will try to fetch it via{' '}
                  <Anchor
                    href='https://unavatar.io'
                    target='_blank'
                  >
                    unavatar.io
                  </Anchor>{' '}
                  service.
                </Text>
              </Box>
            </Group>

            <div>
              <Text
                fz={14}
                fw={600}
                mb='sm'
              >
                Profile information
              </Text>
              <SimpleGrid
                cols={{ base: 1, sm: 2 }}
                spacing='md'
              >
                <TextInput
                  label='Name'
                  placeholder='User full name'
                  required
                  value={form.data.name}
                  onChange={e => updateValue('name', e.target.value)}
                  error={form.errors.name}
                />

                <TextInput
                  label='Job title'
                  placeholder='e.g. Frontend Developer'
                  required
                  value={form.data.job_title}
                  onChange={e => updateValue('job_title', e.target.value)}
                  error={form.errors.job_title}
                />
              </SimpleGrid>

              <Box mt='md'>
                <TextInput
                  label='Phone'
                  placeholder='+974 XXXX XXXX'
                  value={form.data.phone}
                  onChange={e => updateValue('phone', e.target.value)}
                  error={form.errors.phone}
                />
              </Box>
            </div>

            <Divider />

            <div>
              <Text
                fz={14}
                fw={600}
                mb='sm'
              >
                Login credentials
              </Text>
              <Stack gap='md'>
                <TextInput
                  label='Email'
                  placeholder='User email'
                  required
                  value={form.data.email}
                  onChange={e => updateValue('email', e.target.value)}
                  onBlur={() => form.validate('email')}
                  error={form.errors.email}
                />

                <SimpleGrid
                  cols={{ base: 1, sm: 2 }}
                  spacing='md'
                >
                  <PasswordInput
                    label='Password'
                    placeholder='Leave blank to keep current password'
                    value={form.data.password}
                    onChange={e => updateValue('password', e.target.value)}
                    error={form.errors.password}
                  />

                  <PasswordInput
                    label='Confirm password'
                    placeholder='Confirm password'
                    value={form.data.password_confirmation}
                    onChange={e => updateValue('password_confirmation', e.target.value)}
                    error={form.errors.password_confirmation}
                  />
                </SimpleGrid>
              </Stack>
            </div>

            <Divider />

            <Group justify='flex-end'>
              <ActionButton loading={form.processing}>Update profile</ActionButton>
            </Group>
          </Stack>
        </form>
      </ContainerBox>
    </Box>
  );
};

ProfileIndex.layout = page => <Layout title='Profile'>{page}</Layout>;

export default ProfileIndex;
