import { COLORS } from "@/core/constants/colors";

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'STOPPED_AT':
      return COLORS.red;
    case 'INCOMING_AT':
      return COLORS.amber;
    default:
      return COLORS.cyan;
  }
};

export const getOccupancyColor = (occupancy: string) => {
  switch (occupancy) {
    case 'FULL':
      return COLORS.red;
    case 'FEW_SEATS_AVAILABLE':
      return COLORS.amber;
    default:
      return COLORS.green;
  }
};

export const getRevenueColor = (status: string) => {
  switch (status) {
    case 'REVENUE':
      return COLORS.green;
    default:
      return COLORS.red;
  }
};
