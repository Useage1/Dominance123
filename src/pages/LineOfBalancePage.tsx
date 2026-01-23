import { FilterTableView } from '../components/FilterTableView/FilterTableView';

interface LineOfBalancePageProps {
  title: string;
}

const columns = [
  { field: 'vsvtNumber', headerName: 'VSVT Number' },
  { field: 'orderid', headerName: 'Order ID' },
  { field: 'vsvtName', headerName: 'VSVT Name' },
  { field: 'title', headerName: 'Title' },
  { field: 'program', headerName: 'Program' },
  { field: 'test', headerName: 'Test' },
  { field: 'status', headerName: 'Status' },
  { field: 'location', headerName: 'Location' },
  { field: 'shopPercentComplete', headerName: 'Complete %' },
  { field: 'shopHeldFor', headerName: 'Held For' },
  { field: 'projectName', headerName: 'Project Name' },
];

export function LineOfBalancePage({ title }: LineOfBalancePageProps) {
  return <FilterTableView title={title} columns={columns} />;
}
