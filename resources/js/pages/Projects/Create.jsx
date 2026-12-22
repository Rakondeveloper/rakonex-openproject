import ActionButton from '@/components/ActionButton';
import useAuthorization from '@/hooks/useAuthorization';
import useForm from '@/hooks/useForm';
import ContainerBox from '@/layouts/ContainerBox';
import Layout from '@/layouts/MainLayout';
import { redirectTo } from '@/utils/route';
import { usePage } from '@inertiajs/react';
import {
  Anchor,
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Divider,
  Group,
  MultiSelect,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { IconCheck, IconFolderPlus, IconUsers } from '@tabler/icons-react';
import { useState } from 'react';
import AddCompanyModal from './components/AddCompanyModal';
import ClientCompanySelect from './components/ClientCompanySelect';

const SectionHeader = ({ number, title, description }) => (
  <Group justify='space-between' align='flex-start' mb='md' wrap='nowrap'>
    <div>
      <Group gap={8} align='center'>
        <Badge size='sm' radius='sm' variant='light' color='dark' fw={700}>
          {number}
        </Badge>
        <Text fz={15} fw={600}>
          {title}
        </Text>
      </Group>
      {description && (
        <Text fz={13} c='dimmed' mt={4}>
          {description}
        </Text>
      )}
    </div>
  </Group>
);

const ProjectCreate = ({ dropdowns: { companies = [], users = [] } }) => {
  const { auth } = usePage().props;
  const { can, isAdmin } = useAuthorization();
  const canAssignOwner = isAdmin() || can('edit project user access');
  const canCreateCompany = isAdmin() || can('create client company');

  const [companyOptions, setCompanyOptions] = useState(companies);
  const [addCompanyOpened, setAddCompanyOpened] = useState(false);
  const [initialCompanyName, setInitialCompanyName] = useState('');

  const [form, submit, updateValue] = useForm('post', route('projects.store'), {
    name: '',
    description: '',
    client_company_id: '',
    owner_id: auth?.user?.id ? String(auth.user.id) : '',
    users: [],
  });

  const handleCompanyCreated = newCompany => {
    setCompanyOptions(prev =>
      [...prev.filter(item => item.value !== newCompany.value), newCompany].sort((a, b) =>
        a.label.localeCompare(b.label)
      )
    );
    updateValue('client_company_id', newCompany.value);
  };

  const usersById = new Map(users.map(user => [user.value, user]));

  const renderUserOption = ({ option, checked }) => {
    const user = usersById.get(option.value);

    return (
      <Group justify='space-between' wrap='nowrap' w='100%'>
        <Group gap='sm' wrap='nowrap'>
          <Avatar src={user?.avatar} size={26} radius='xl'>
            {option.label?.slice(0, 2).toUpperCase()}
          </Avatar>
          <Text size='sm' truncate>
            {option.label}
          </Text>
        </Group>
        {checked && <IconCheck size={15} stroke={1.8} />}
      </Group>
    );
  };

  const handleSubmit = event => {
    if (form.processing) {
      event.preventDefault();
      return;
    }

    submit(event);
  };

  return (
    <Box className='wl-form-shell'>
      <Breadcrumbs fz={14} mb={16}>
        <Anchor href='#' onClick={() => redirectTo('projects.index')} fz={14}>
          Projects
        </Anchor>
        <Text fz={14}>Create</Text>
      </Breadcrumbs>

      <Group justify='space-between' align='flex-end' mb='lg' pr={{ base: 0, sm: 52 }}>
        <div>
          <Title order={1} fz={26} fw={700}>
            Create New Project
          </Title>
          <Text size='sm' c='dimmed' mt={4}>
            Set up your project, select a client, and assign your team.
          </Text>
        </div>
      </Group>

      <ContainerBox p={{ base: 20, sm: 28 }}>
        <form onSubmit={handleSubmit}>
          <Stack gap='xl'>
            <div>
              <SectionHeader
                number='01'
                title='Project Information'
                description='Give your project a clear name and optional scope summary.'
              />
              <Stack gap='md'>
                <TextInput
                  label='Project Name'
                  placeholder='e.g. Rakonex Client Portal Redesign'
                  required
                  value={form.data.name}
                  onChange={e => updateValue('name', e.target.value)}
                  error={form.errors.name}
                />

                <Textarea
                  label='Project Description'
                  placeholder='Outline key deliverables, goals, or context for the team (optional)...'
                  autosize
                  minRows={3}
                  maxRows={7}
                  value={form.data.description}
                  onChange={e => updateValue('description', e.target.value)}
                  error={form.errors.description}
                />
              </Stack>
            </div>

            <Divider />

            <div>
              <SectionHeader
                number='02'
                title='Client & Team'
                description='Connect the requesting client company and choose who can access this project.'
              />
              <Stack gap='md'>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing='md'>
                  <ClientCompanySelect
                    companies={companyOptions}
                    value={form.data.client_company_id}
                    onChange={value => updateValue('client_company_id', value || '')}
                    error={form.errors.client_company_id}
                    canCreate={canCreateCompany}
                    onAddNew={searchTerm => {
                      setInitialCompanyName(searchTerm);
                      setAddCompanyOpened(true);
                    }}
                  />

                  <Select
                    label='Project Owner'
                    description={
                      canAssignOwner
                        ? 'Assigned automatically to you; you may transfer ownership.'
                        : 'Assigned automatically to you.'
                    }
                    placeholder='Select project owner'
                    searchable
                    disabled={!canAssignOwner}
                    value={form.data.owner_id}
                    onChange={value => updateValue('owner_id', value || '')}
                    data={users}
                    renderOption={renderUserOption}
                    error={form.errors.owner_id}
                  />
                </SimpleGrid>

                <MultiSelect
                  label='Project Members'
                  description='Selected team members will have access to this project and its tasks.'
                  placeholder='Search and add team members'
                  searchable
                  clearable
                  hidePickedOptions={false}
                  nothingFoundMessage='No matching team members'
                  leftSection={<IconUsers size={16} stroke={1.6} />}
                  value={form.data.users}
                  onChange={values => updateValue('users', values)}
                  data={users}
                  renderOption={renderUserOption}
                  error={form.errors.users}
                />
              </Stack>
            </div>

            <Divider />

            <div>
              <SectionHeader
                number='03'
                title='Project Settings'
                description='New projects start as Active and automatically include default task workflow columns.'
              />
              <Paper withBorder radius='md' p='md'>
                <Group justify='space-between' align='center' wrap='wrap' gap='sm'>
                  <div>
                    <Text fz={14} fw={600}>
                      Project Status
                    </Text>
                    <Text fz={12} c='dimmed'>
                      Active projects appear in the Dashboard and Projects workspace immediately.
                    </Text>
                  </div>
                  <Badge color='teal' variant='light' size='md' radius='xl'>
                    Active
                  </Badge>
                </Group>
              </Paper>
            </div>

            <Divider />

            <Group justify='space-between' align='center' wrap='wrap' gap='sm'>
              <Button
                variant='default'
                radius='xl'
                size='sm'
                h={40}
                px={20}
                disabled={form.processing}
                onClick={() => redirectTo('projects.index')}
              >
                Cancel
              </Button>

              <ActionButton
                loading={form.processing}
                disabled={form.processing}
                leftSection={<IconFolderPlus size={16} stroke={1.8} />}
              >
                Create Project
              </ActionButton>
            </Group>
          </Stack>
        </form>
      </ContainerBox>

      <AddCompanyModal
        opened={addCompanyOpened}
        initialName={initialCompanyName}
        onClose={() => setAddCompanyOpened(false)}
        onCreated={handleCompanyCreated}
      />
    </Box>
  );
};

ProjectCreate.layout = page => <Layout title='Create New Project'>{page}</Layout>;

export default ProjectCreate;
