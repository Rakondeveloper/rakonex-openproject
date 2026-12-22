import ActionButton from '@/components/ActionButton';
import BackButton from '@/components/BackButton';
import useForm from '@/hooks/useForm';
import ContainerBox from '@/layouts/ContainerBox';
import Layout from '@/layouts/MainLayout';
import { PricingType } from '@/utils/enums';
import { redirectTo } from '@/utils/route';
import { usePage } from '@inertiajs/react';
import {
  Anchor,
  Box,
  Breadcrumbs,
  Divider,
  Group,
  MultiSelect,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
} from '@mantine/core';
import { useEffect, useState } from 'react';

const ProjectEdit = ({ dropdowns: { companies, users, currencies } }) => {
  const { item } = usePage().props;
  const [currencySymbol, setCurrencySymbol] = useState();

  const [form, submit, updateValue] = useForm('post', route('projects.update', item.id), {
    _method: 'put',
    name: item.name,
    description: item.description || '',
    default_pricing_type: item.default_pricing_type || PricingType.HOURLY,
    client_company_id: item.client_company_id || '',
    rate: item.rate / 100 || 0,
    users: item.users.map(i => i.id.toString()),
  });

  useEffect(() => {
    let symbol = currencies.find(i =>
      i.client_companies.find(c => c.id.toString() === form.data.client_company_id.toString())
    )?.symbol;

    if (symbol) {
      setCurrencySymbol(symbol);
    }
  }, [form.data.client_company_id]);

  const pricingTypes = [
    { value: PricingType.HOURLY, label: 'Hourly' },
    { value: PricingType.FIXED, label: 'Fixed' },
  ];

  return (
    <Box className='wl-form-shell'>
      <Breadcrumbs
        fz={14}
        mb={16}
      >
        <Anchor
          href='#'
          onClick={() => redirectTo('projects.index')}
          fz={14}
        >
          Projects
        </Anchor>
        <div>Edit</div>
      </Breadcrumbs>

      <Group
        justify='space-between'
        align='flex-end'
        mb='lg'
      >
        <div>
          <Title order={1}>Edit project</Title>
          <Text
            size='sm'
            c='dimmed'
            mt={4}
          >
            Update project details, team access, and billing configuration.
          </Text>
        </div>
      </Group>

      <ContainerBox>
        <form onSubmit={submit}>
          <Stack gap='xl'>
            <div>
              <Text
                fz={14}
                fw={600}
                mb='sm'
              >
                Project information
              </Text>
              <Stack gap='md'>
                <TextInput
                  label='Project name'
                  placeholder='Project name'
                  required
                  value={form.data.name}
                  onChange={e => updateValue('name', e.target.value)}
                  error={form.errors.name}
                />

                <Textarea
                  label='Description'
                  placeholder='Project description'
                  autosize
                  minRows={4}
                  maxRows={8}
                  value={form.data.description}
                  onChange={e => updateValue('description', e.target.value)}
                />
              </Stack>
            </div>

            <Divider />

            <div>
              <Text
                fz={14}
                fw={600}
                mb='sm'
              >
                Project access
              </Text>
              <SimpleGrid
                cols={{ base: 1, sm: 2 }}
                spacing='md'
              >
                <Select
                  label='Company requesting work'
                  placeholder='Select company'
                  required
                  searchable
                  value={form.data.client_company_id?.toString()}
                  onChange={value => updateValue('client_company_id', value)}
                  data={companies}
                  error={form.errors.client_company_id}
                />

                <MultiSelect
                  label='Grant access to users'
                  placeholder='Select users'
                  searchable
                  value={form.data.users}
                  onChange={values => updateValue('users', values)}
                  data={users}
                  error={form.errors.users}
                />
              </SimpleGrid>
            </div>

            <Divider />

            <div>
              <Text
                fz={14}
                fw={600}
                mb='sm'
              >
                Project pricing
              </Text>
              <SimpleGrid
                cols={{ base: 1, sm: 2 }}
                spacing='md'
              >
                <Select
                  label='Default pricing type'
                  placeholder='Select pricing type'
                  required
                  value={form.data.default_pricing_type}
                  onChange={value => updateValue('default_pricing_type', value)}
                  data={pricingTypes}
                  error={form.errors.default_pricing_type}
                />

                <NumberInput
                  label='Hourly rate'
                  allowNegative={false}
                  clampBehavior='strict'
                  decimalScale={2}
                  fixedDecimalScale={true}
                  prefix={currencySymbol}
                  value={form.data.rate}
                  onChange={value => updateValue('rate', value)}
                  error={form.errors.rate}
                />
              </SimpleGrid>
            </div>

            <Divider />

            <Group justify='space-between'>
              <BackButton route='projects.index' />
              <ActionButton loading={form.processing}>Update project</ActionButton>
            </Group>
          </Stack>
        </form>
      </ContainerBox>
    </Box>
  );
};

ProjectEdit.layout = page => <Layout title='Edit project'>{page}</Layout>;

export default ProjectEdit;
