import type { RevenueBucket } from "@/lib/admin/revenue";
import type { BookingStatus } from "@/lib/booking/status";
import type {
  BookingSummary,
  EditorAvailability,
  ProviderBooking,
} from "@/lib/booking/types";

// Shapes of the API's JSON answers. They mirror the server's responses.

export type PatientBookings = { bookings: BookingSummary[] };

export type ProviderDashboard =
  | { provider: null }
  | {
      provider: { slug: string; name: string; timezone: string };
      bookings: ProviderBooking[];
      availability: EditorAvailability;
    };

export type StatusTotals = Record<BookingStatus, { count: number; valueCents: number }>;

export type DoctorAdminRow = {
  slug: string;
  name: string;
  specialty: string;
  active: boolean;
  linkedEmail: string | null;
  linked: boolean;
  bookings: number;
};

export type AdminOverview = {
  totals: StatusTotals;
  revenue: RevenueBucket[];
  bookings: ProviderBooking[];
  doctors: DoctorAdminRow[];
};
