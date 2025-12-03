import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

interface PaginationProps {
  count: number;
  page: number;
  onChange: (event: React.ChangeEvent<unknown>, value: number) => void;
}

export const Pagin: React.FC<PaginationProps> = ({ count, page, onChange }) => {
  return (
    <Stack spacing={2} alignItems="center">
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        shape="rounded"
        sx={{
          '& .MuiPaginationItem-root': {
            borderRadius: '50%', 
            width: 40,
            height: 40,
          },
        }}
      />
    </Stack>
  );
};
