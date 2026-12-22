import useForm from '@/hooks/useForm';
import Layout from '@/layouts/MainLayout';
import { money } from '@/utils/currency';
import { currentUrlParams } from '@/utils/route';
import { usePage } from '@inertiajs/react';
import { Table } from '@mantine/core';
import { IconCurrencyDollar } from '@tabler/icons-react';
import dayjs from 'dayjs';
import ReportLayout from './components/ReportLayout';

const FixedPriceSum = () => {
  let { users, dropdowns } = usePage().props;

  const params = currentUrlParams();

  const [form, submit, updateValue] = useForm('get', route('reports.fixed-price.sum'), {
    projects: params.projects?.map(String) || [],
    users: params.users?.map(String) || [],
    dateRange:
      params.dateRange && params.dateRange[0] && params.dateRange[1]
        ? [String(params.dateRange[0]).slice(0, 10), String(params.dateRange[1]).slice(0, 10)]
        : [dayjs().subtract(1, 'week').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')],
    completed: params.completed !== undefined ? params.completed : true,
    billable: params.billable !== undefined ? params.billable : true,
  });

  const getTotalFixedPrice = () => {
    return users.reduce((total, user) => total + parseInt(user.total_fixed_price), 0);
  };

  const getTotalTasks = () => {
    return users.reduce((total, user) => total + parseInt(user.total_tasks), 0);
  };

  return (
    <ReportLayout
      breadcrumb='Fixed price sum'
      title='Fixed price sum'
      description='Review fixed-price tasks and their associated amounts.'
      form={form}
      submit={submit}
      updateValue={updateValue}
      dropdowns={dropdowns}
      hasResults={users.length > 0}
      emptyIcon={IconCurrencyDollar}
      emptyTitle='No fixed-price tasks found'
      emptySubtitle='Try changing your selected filters'
    >
      <Table.ScrollContainer minWidth={560}>
        <Table horizontalSpacing='md' verticalSpacing='sm' striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>User</Table.Th>
              <Table.Th>Total Tasks</Table.Th>
              <Table.Th>Total Fixed Price</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {users.map(user => (
              <Table.Tr key={user.user_id}>
                <Table.Td fw={500}>{user.user_name}</Table.Td>
                <Table.Td className='wl-mono'>{user.total_tasks}</Table.Td>
                <Table.Td className='wl-mono'>{money(user.total_fixed_price)}</Table.Td>
              </Table.Tr>
            ))}
            <Table.Tr fw={700} style={{ borderTop: '2px solid var(--wl-border, #e9ecef)' }}>
              <Table.Td>Total</Table.Td>
              <Table.Td className='wl-mono'>{getTotalTasks()}</Table.Td>
              <Table.Td className='wl-mono'>{money(getTotalFixedPrice())}</Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </ReportLayout>
  );
};

FixedPriceSum.layout = page => <Layout title='Fixed price sum'>{page}</Layout>;

export default FixedPriceSum;
