import EmptyWithIcon from '@/components/EmptyWithIcon';
import ContainerBox from '@/layouts/ContainerBox';
import {
  Breadcrumbs,
  Button,
  Center,
  Checkbox,
  Grid,
  Group,
  MultiSelect,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';

export default function ReportLayout({
  breadcrumb,
  title,
  description,
  form,
  submit,
  updateValue,
  dropdowns,
  hasResults,
  emptyIcon,
  emptyTitle,
  emptySubtitle = 'Try changing selected filters',
  children,
}) {
  return (
    <>
      <Breadcrumbs fz={14} mb={16}>
        <Text c='dimmed'>Reports</Text>
        <Text>{breadcrumb}</Text>
      </Breadcrumbs>

      <Stack gap={4} mb='lg' pr={{ base: 0, sm: 52 }}>
        <Title order={1} fz={26} fw={700}>
          {title}
        </Title>
        <Text fz={14} c='dimmed'>
          {description}
        </Text>
      </Stack>

      <ContainerBox p={{ base: 18, sm: 24 }} mb='lg'>
        <form onSubmit={submit}>
          <Grid gutter='md' align='flex-end'>
            <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
              <MultiSelect
                label='Projects'
                placeholder={form.data.projects.length ? null : 'Select projects'}
                required
                searchable
                value={form.data.projects}
                onChange={values => updateValue('projects', values)}
                data={dropdowns.projects}
                error={form.errors.projects}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
              <MultiSelect
                label='Users'
                placeholder={form.data.users.length ? null : 'Select users'}
                required
                searchable
                value={form.data.users}
                onChange={values => updateValue('users', values)}
                data={dropdowns.users}
                error={form.errors.users}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
              <DatePickerInput
                type='range'
                label='Date range'
                valueFormat='MMM D'
                placeholder='Pick dates range'
                clearable
                allowSingleDateInRange
                value={form.data.dateRange}
                onChange={dates => updateValue('dateRange', dates)}
              />
            </Grid.Col>

            <Grid.Col span={12}>
              <Group justify='space-between' align='center' wrap='wrap' gap='md' pt={4}>
                <Group gap='lg' wrap='wrap'>
                  <Checkbox
                    label='Billable'
                    checked={form.data.billable}
                    onChange={event => updateValue('billable', event.currentTarget.checked)}
                  />
                  <Checkbox
                    label='Completed'
                    checked={form.data.completed}
                    onChange={event => updateValue('completed', event.currentTarget.checked)}
                  />
                </Group>

                <Button
                  type='submit'
                  radius='xl'
                  h={40}
                  px={20}
                  disabled={form.processing}
                  loading={form.processing}
                >
                  Submit
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </form>
      </ContainerBox>

      <ContainerBox p={{ base: 18, sm: 24 }}>
        {hasResults ? (
          children
        ) : (
          <Center py={56}>
            <EmptyWithIcon title={emptyTitle} subtitle={emptySubtitle} icon={emptyIcon} />
          </Center>
        )}
      </ContainerBox>
    </>
  );
}
