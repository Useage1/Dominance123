import { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { appData } from '../../data/data';
import './FilterTableView.css';

interface ColumnConfig {
  field: string;
  headerName: string;
  width?: number;
}

interface FilterTableViewProps {
  title: string;
  columns: ColumnConfig[];
  data?: any[];
}

export function FilterTableView({ title, columns, data = appData.demoTableData }: FilterTableViewProps) {
  const [filters, setFilters] = useState({
    workCenter: '',
    workPackage: '',
    program: '',
    test: '',
  });

  const handleFilterChange = (field: string, value: string) => {
    setFilters({ ...filters, [field]: value });
  };

  const handleApplyFilter = () => {
    console.log('Applying filters:', filters);
    // Filter logic will be implemented here
  };

  const handleRequestAccess = () => {
    console.log('Request Access clicked');
    // Request access logic
  };

  return (
    <Box className="filter-table-view">
      {/* Filter Bar */}
      <Box className="filter-bar">
        <FormControl size="small" className="filter-control">
          <InputLabel>Work Center</InputLabel>
          <Select
            value={filters.workCenter}
            onChange={(e) => handleFilterChange('workCenter', e.target.value)}
            label="Work Center"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="WC1">Work Center 1</MenuItem>
            <MenuItem value="WC2">Work Center 2</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" className="filter-control">
          <InputLabel>Work Package</InputLabel>
          <Select
            value={filters.workPackage}
            onChange={(e) => handleFilterChange('workPackage', e.target.value)}
            label="Work Package"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="WP1">Package 1</MenuItem>
            <MenuItem value="WP2">Package 2</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" className="filter-control">
          <InputLabel>Program</InputLabel>
          <Select
            value={filters.program}
            onChange={(e) => handleFilterChange('program', e.target.value)}
            label="Program"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="X-FATIGUE">X-FATIGUE</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" className="filter-control">
          <InputLabel>Test</InputLabel>
          <Select
            value={filters.test}
            onChange={(e) => handleFilterChange('test', e.target.value)}
            label="Test"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="MISC">MISC</MenuItem>
          </Select>
        </FormControl>

        <Button variant="contained" size="small" onClick={handleApplyFilter} className="filter-button">
          Apply My Filter
        </Button>

        <Button variant="outlined" size="small" onClick={handleRequestAccess} className="filter-button">
          Request Access
        </Button>
      </Box>

      {/* Data Table */}
      <TableContainer component={Paper} className="table-container">
        <Table size="small" className="data-table">
          <TableHead>
            <TableRow className="table-header">
              {columns.map((column) => (
                <TableCell key={column.field} className="table-header-cell">
                  {column.headerName}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index} className="table-row">
                {columns.map((column) => (
                  <TableCell key={column.field} className="table-cell">
                    {row[column.field] ?? '-'}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}