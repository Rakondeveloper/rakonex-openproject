import useForm from '@/hooks/useForm';
import Layout from '@/layouts/MainLayout';
import { currentUrlParams } from '@/utils/route';
import { usePage } from '@inertiajs/react';
import { Table } from '@mantine/core';
import { IconClock } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { round } from 'lodash';
import ReportLayout from './components/ReportLayout';

const DailyLoggedTime = () => {
  let { items, users, dropdowns } = usePage().props;

  const params = currentUrlParams();

  const [form, submit, updateValue] = useForm('get', route('reports.logged-time.daily'), {
    projects: params.projects?.map(String) || [],
    users: params.users?.map(String) || [],
    dateRange:
      params.dateRange && params.dateRange[0] && params.dateRange[1]
        ? [String(params.dateRange[0]).slice(0, 10), String(params.dateRange[1]).slice(0, 10)]
        : [dayjs().subtract(1, 'week').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')],
    completed: params.completed !== undefined ? params.completed : true,
    billable: params.billable !== undefined ? params.billable : true,
  });

  const dates = Object.keys(items);
  const userKeys = Object.keys(users);

  return (
    <ReportLayout
      breadcrumb='Daily logged time'
      title='Daily logged time'
      description='Review daily logged hours per team member across selected dates.'
      form={form}
      submit={submit}
      updateValue={updateValue}
      dropdowns={dropdowns}
      hasResults={dates.length > 0}
      emptyIcon={IconClock}
      emptyTitle='No logged time found'
      emptySubtitle='Try adjusting your selected filters'
    >
      <Table.ScrollContainer minWidth={640}>
        <Table horizontalSpacing='md' verticalSpacing='sm' striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Date</Table.Th>
              {userKeys.map(key => (
                <Table.Th key={users[key].user_id}>{users[key].user_name}</Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {dates.map(date => (
              <Table.Tr key={date}>
                <Table.Td className='wl-mono' fw={500}>
                  {date}
                </Table.Td>
                {userKeys.map(userId => (
                  <Table.Td key={`${date}-${userId}`} className='wl-mono'>
                    {round(items[date][userId]?.total_hours || 0, 2).toFixed(2)} h
                  </Table.Td>
                ))}
              </Table.Tr>
            ))}
            <Table.Tr fw={700} style={{ borderTop: '2px solid var(--wl-border, #e9ecef)' }}>
              <Table.Td align='right'>SUM</Table.Td>
              {userKeys.map(userId => (
                <Table.Td key={userId} className='wl-mono'>
                  {dates
                    .reduce(
                      (acc, date) => acc + Number(items[date][userId]?.total_hours || 0),
                      0
                    )
                    .toFixed(2)}{' '}
                  h
                </Table.Td>
              ))}
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </ReportLayout>
  );
};

DailyLoggedTime.layout = page => <Layout title='Daily logged time'>{page}</Layout>;

export default DailyLoggedTime;
