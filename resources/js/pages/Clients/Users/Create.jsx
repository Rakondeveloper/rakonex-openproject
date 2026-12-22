import ActionButton from '@/components/ActionButton';
import BackButton from '@/components/BackButton';
import useForm from '@/hooks/useForm';
import ContainerBox from '@/layouts/ContainerBox';
import Layout from '@/layouts/MainLayout';
import { redirectTo } from '@/utils/route';
import { getInitials } from '@/utils/user';
import { usePage } from '@inertiajs/react';
import {
  Anchor,
  Avatar,
  Box,
  Breadcrumbs,
  Divider,
  FileInput,
  Group,
  MultiSelect,
  PasswordInput,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';

const ClientCreate = () => {
  const {
    dropdowns: { companies },
  } = usePage().props;

  const [form, submit, updateValue] = useForm('post', route('clients.users.store'), {
    avatar: null,
    name: '',
    phone: '',
    email: '',
    password: '',
    password_confirmation: '',
    companies: [],
  });

  return (
    <Box className='wl-form-shell'>
      <Breadcrumbs
        fz={14}
        mb={16}
      >
        <Anchor
          href='#'
          onClick={() => redirectTo('clients.users.index')}
          fz={14}
        >
          Clients
        </Anchor>
        <div>Create</div>
      </Breadcrumbs>

      <Box mb='lg'>
        <Title order={1}>Create client</Title>
        <Text
          size='sm'
          c='dimmed'
          mt={4}
        >
          Add a client user account, assign companies, and set login credentials.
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
                src={form.data.avatar !== null ? URL.createObjectURL(form.data.avatar) : null}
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
                Client information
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
                  label='Phone'
                  placeholder='+974 XXXX XXXX'
                  value={form.data.phone}
                  onChange={e => updateValue('phone', e.target.value)}
                  error={form.errors.phone}
                />
              </SimpleGrid>

              <Box mt='md'>
                <MultiSelect
                  label='Companies'
                  placeholder='Clients companies'
                  searchable
                  value={form.data.companies}
                  onChange={values => updateValue('companies', values)}
                  data={companies}
                  error={form.errors.companies}
                />
                {form.data.companies.length === 0 && (
                  <Text
                    c='dimmed'
                    fz='xs'
                    mt={6}
                  >
                    If left empty, you will be asked to create a company after creating the client.
                  </Text>
                )}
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
                    placeholder='User password'
                    required
                    value={form.data.password}
                    onChange={e => updateValue('password', e.target.value)}
                    error={form.errors.password}
                  />

                  <PasswordInput
                    label='Confirm password'
                    placeholder='Confirm password'
                    required
                    value={form.data.password_confirmation}
                    onChange={e => updateValue('password_confirmation', e.target.value)}
                    error={form.errors.password_confirmation}
                  />
                </SimpleGrid>
              </Stack>
            </div>

            <Divider />

            <Group justify='space-between'>
              <BackButton route='clients.users.index' />
              <ActionButton loading={form.processing}>Create client</ActionButton>
            </Group>
          </Stack>
        </form>
      </ContainerBox>
    </Box>
  );
};

ClientCreate.layout = page => <Layout title='Create client'>{page}</Layout>;

export default ClientCreate;
