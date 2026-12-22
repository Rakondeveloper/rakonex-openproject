import useForm from '@/hooks/useForm';
import Layout from '@/layouts/MainLayout';
import { money } from '@/utils/currency';
import { currentUrlParams } from '@/utils/route';
import { usePage } from '@inertiajs/react';
import { Divider, Stack, Table, Text } from '@mantine/core';
import { IconClock } from '@tabler/icons-react';
import dayjs from 'dayjs';
import round from 'lodash/round';
import ReportLayout from './components/ReportLayout';

const LoggedTimeSum = () => {
  let { projects, clientCompanies, dropdowns } = usePage().props;

  const params = currentUrlParams();

  const [form, submit, updateValue] = useForm('get', route('reports.logged-time.sum'), {
    projects: params.projects?.map(String) || [],
    users: params.users?.map(String) || [],
    dateRange:
      params.dateRange && params.dateRange[0] && params.dateRange[1]
        ? [String(params.dateRange[0]).slice(0, 10), String(params.dateRange[1]).slice(0, 10)]
        : [dayjs().subtract(1, 'week').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')],
    completed: params.completed !== undefined ? params.completed : true,
    billable: params.billable !== undefined ? params.billable : true,
  });

  const formatMoney = (value, clientCompanyId) => {
    const currency = clientCompanies.find(i => i.id === clientCompanyId)?.currency;
    return money(value, currency?.code, currency?.decimals);
  };

  const calculateProfit = row => {
    return row.total_hours * row.project_rate - row.total_hours * row.user_rate;
  };

  const projectIds = Object.keys(projects);

  return (
    <ReportLayout
      breadcrumb='Logged time sum'
      title='Logged time sum'
      description='Review total logged hours across projects and team members.'
      form={form}
      submit={submit}
      updateValue={updateValue}
      dropdowns={dropdowns}
      hasResults={projectIds.length > 0}
      emptyIcon={IconClock}
      emptyTitle='No logged time found'
      emptySubtitle='Try adjusting your selected filters'
    >
      <Stack gap='xl'>
        {projectIds.map((projectId, index) => (
          <div key={projectId}>
            {index > 0 && <Divider mb='xl' />}
            <Text fz={18} fw={600} mb='sm'>
              {projects[projectId][0].project_name}
            </Text>
            <Table.ScrollContainer minWidth={720}>
              <Table horizontalSpacing='md' verticalSpacing='sm' striped highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>User</Table.Th>
                    <Table.Th>Logged time</Table.Th>
                    <Table.Th>Project rate</Table.Th>
                    <Table.Th>User rate</Table.Th>
                    <Table.Th>Expense</Table.Th>
                    <Table.Th>Profit</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {projects[projectId].map(row => (
                    <Table.Tr key={row.user_id}>
                      <Table.Td fw={500}>{row.user_name}</Table.Td>
                      <Table.Td className='wl-mono'>
                        {round(row.total_hours, 2).toFixed(2)} h
                      </Table.Td>
                      <Table.Td className='wl-mono'>
                        {formatMoney(row.project_rate, row.client_company_id)}
                      </Table.Td>
                      <Table.Td className='wl-mono' opacity={row.user_rate === 0 ? 0.3 : 1}>
                        {formatMoney(row.user_rate, row.client_company_id)}
                      </Table.Td>
                      <Table.Td className='wl-mono' opacity={row.user_rate === 0 ? 0.3 : 1}>
                        {formatMoney(row.total_hours * row.user_rate, row.client_company_id)}
                      </Table.Td>
                      <Table.Td
                        className='wl-mono'
                        fw={600}
                        c={calculateProfit(row) < 0 ? 'red.7' : 'green.7'}
                      >
                        {formatMoney(calculateProfit(row), row.client_company_id)}
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </div>
        ))}
      </Stack>
    </ReportLayout>
  );
};

LoggedTimeSum.layout = page => <Layout title='Logged time sum'>{page}</Layout>;

export default LoggedTimeSum;
