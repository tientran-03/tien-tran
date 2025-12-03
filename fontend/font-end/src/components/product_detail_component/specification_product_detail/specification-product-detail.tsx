import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
  Button,
} from "@mui/material";
import React from "react";

interface SpecItem {
  label: string;
  value: string | number;
}

interface SpecificationProductProps {
  specs: SpecItem[];
}

export const SpecificationProduct: React.FC<SpecificationProductProps> = ({ specs }) => {
  return (
    <div className="m-4">
      <Typography
        variant="h6"
        sx={{
          fontWeight: "bold",
          color: "red",
          mb: 2,
        }}
      >
        Thông số kỹ thuật
      </Typography>

      <TableContainer component={Paper} sx={{ border: "1px solid #eee" }}>
        <Table size="small">
          <TableBody>
            {specs.map((item, index) => (
              <TableRow key={index}>
                <TableCell
                  sx={{
                    fontWeight: "bold",
                    width: "40%",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.label}
                </TableCell>
                <TableCell
                  sx={{
                    color: "red",
                    border: "1px solid #ddd",
                  }}
                >
                  {item.value}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

