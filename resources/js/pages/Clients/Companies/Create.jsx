import ActionButton from '@/components/ActionButton';
import BackButton from '@/components/BackButton';
import useForm from '@/hooks/useForm';
import ContainerBox from '@/layouts/ContainerBox';
import Layout from '@/layouts/MainLayout';
import { redirectTo } from '@/utils/route';
import { usePage } from '@inertiajs/react';
import {
  Anchor,
  Box,
  Breadcrumbs,
  Fieldset,
  Grid,
  Group,
  MultiSelect,
  Select,
  TextInput,
  Title,
} from '@mantine/core';

const ClientCompanyCreate = () => {
  const {
    dropdowns: { clients, countries, currencies },
    shared: { regional } = {},
  } = usePage().props;
  const [form, submit, updateValue] = useForm('post', route('clients.companies.store'), {
    name: '',
    address: '',
    building_number: '',
    street_name: '',
    zone_number: '',
    area: '',
    postal_code: '',
    city: 'Doha',
    country_id: regional?.default_country_id ? String(regional.default_country_id) : '',
    currency_id: regional?.default_currency_id ? String(regional.default_currency_id) : '',
    email: '',
    phone: '',
    web: '',
    iban: '',
    swift: '',
    business_id: '',
    tax_id: '',
    vat: '',
    clients: route().params?.client_id ? [route().params.client_id] : [],
  });

  return (
    <Box className='wl-form-shell'>
      <Breadcrumbs
        fz={14}
        mb={30}
      >
        <Anchor
          href='#'
          onClick={() => redirectTo('clients.companies.index')}
          fz={14}
        >
          Companies
        </Anchor>
        <div>Create</div>
      </Breadcrumbs>

      <Grid
        justify='space-between'
        align='flex-end'
        gap='xl'
        mb='lg'
      >
        <Grid.Col span='auto'>
          <Title order={1}>Create company</Title>
        </Grid.Col>
        <Grid.Col span='content'></Grid.Col>
      </Grid>

      <ContainerBox>
        <form onSubmit={submit}>
          <TextInput
            label='Name'
            placeholder='Company name'
            required
            value={form.data.name}
            onChange={e => updateValue('name', e.target.value)}
            error={form.errors.name}
          />

          <Select
            label='Default currency'
            placeholder='Select currency'
            required
            mt='md'
            searchable={true}
            value={form.data.currency_id}
            onChange={value => updateValue('currency_id', value)}
            data={currencies}
            error={form.errors.currency_id}
          />

          <MultiSelect
            label='Clients'
            placeholder='Select clients'
            required
            mt='md'
            value={form.data.clients}
            onChange={values => updateValue('clients', values)}
            data={clients}
            error={form.errors.clients}
          />

          <Fieldset
            legend='Location'
            mt='xl'
          >
            <Group grow>
              <TextInput
                label='Building number'
                placeholder='e.g. 12'
                value={form.data.building_number}
                onChange={e => updateValue('building_number', e.target.value)}
                error={form.errors.building_number}
              />

              <TextInput
                label='Zone number'
                placeholder='e.g. 38'
                value={form.data.zone_number}
                onChange={e => updateValue('zone_number', e.target.value)}
                error={form.errors.zone_number}
              />
            </Group>

            <Group grow mt='md'>
              <TextInput
                label='Street name'
                placeholder='Street name'
                value={form.data.street_name}
                onChange={e => updateValue('street_name', e.target.value)}
                error={form.errors.street_name}
              />

              <TextInput
                label='Area'
                placeholder='e.g. Al Sadd, West Bay'
                value={form.data.area}
                onChange={e => updateValue('area', e.target.value)}
                error={form.errors.area}
              />
            </Group>

            <TextInput
              label='Address'
              placeholder='Additional address details'
              mt='md'
              value={form.data.address}
              onChange={e => updateValue('address', e.target.value)}
              error={form.errors.address}
            />

            <Group grow>
              <TextInput
                label='P.O. Box'
                placeholder='P.O. Box'
                mt='md'
                value={form.data.postal_code}
                onChange={e => updateValue('postal_code', e.target.value)}
                error={form.errors.postal_code}
              />

              <TextInput
                label='City'
                placeholder='Doha'
                mt='md'
                value={form.data.city}
                onChange={e => updateValue('city', e.target.value)}
                error={form.errors.city}
              />
            </Group>

            <Select
              label='Country'
              placeholder='Select country'
              mt='md'
              searchable={true}
              value={form.data.country_id}
              onChange={value => updateValue('country_id', value)}
              data={countries}
              error={form.errors.country_id}
            />
          </Fieldset>

          <Fieldset
            legend='Details'
            mt='xl'
          >
            <TextInput
              label='Business ID'
              placeholder='Business ID'
              value={form.data.business_id}
              onChange={e => updateValue('business_id', e.target.value)}
              error={form.errors.business_id}
            />

            <TextInput
              label='Tax ID'
              placeholder='Tax ID'
              mt='md'
              value={form.data.tax_id}
              onChange={e => updateValue('tax_id', e.target.value)}
              error={form.errors.tax_id}
            />

            <TextInput
              label='VAT'
              placeholder='VAT'
              mt='md'
              value={form.data.vat}
              onChange={e => updateValue('vat', e.target.value)}
              error={form.errors.vat}
            />
          </Fieldset>

          <Fieldset
            legend='Finance'
            mt='xl'
          >
            <TextInput
              label='IBAN'
              placeholder='IBAN'
              value={form.data.iban}
              onChange={e => updateValue('iban', e.target.value)}
              error={form.errors.iban}
            />

            <TextInput
              label='SWIFT'
              placeholder='SWIFT'
              mt='md'
              value={form.data.swift}
              onChange={e => updateValue('swift', e.target.value)}
              error={form.errors.swift}
            />

            <Select
              label='Default currency'
              placeholder='Select currency'
              required
              mt='md'
              searchable={true}
              value={form.data.currency_id}
              onChange={value => updateValue('currency_id', value)}
              data={currencies}
              error={form.errors.currency_id}
            />
          </Fieldset>

          <Fieldset
            legend='Contact'
            mt='xl'
          >
            <Group grow>
              <TextInput
                label='Email'
                placeholder='Email'
                value={form.data.email}
                onChange={e => updateValue('email', e.target.value)}
                error={form.errors.email}
              />

              <TextInput
                label='Phone'
                placeholder='+974 XXXX XXXX'
                value={form.data.phone}
                onChange={e => updateValue('phone', e.target.value)}
                error={form.errors.phone}
              />
            </Group>

            <TextInput
              label='Web'
              placeholder='Web'
              mt='md'
              value={form.data.web}
              onChange={e => updateValue('web', e.target.value)}
              error={form.errors.web}
            />
          </Fieldset>

          <Group
            justify='space-between'
            mt='xl'
          >
            <BackButton route='clients.companies.index' />
            <ActionButton loading={form.processing}>Create</ActionButton>
          </Group>
        </form>
      </ContainerBox>
    </Box>
  );
};

ClientCompanyCreate.layout = page => <Layout title='Create company'>{page}</Layout>;

export default ClientCompanyCreate;
