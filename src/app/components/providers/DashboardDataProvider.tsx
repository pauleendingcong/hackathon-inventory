'use client';

import { useEffect } from 'react';
import { useEmployeeContext, useShiftCategoriesContext } from '@/contexts';
import { type ShiftCategory } from '@/types/shift.model';
import {
  type Location,
  type LocationShiftCategoryRaw,
} from '@/types/location.model';
import { type Role } from '@/types/role.model';
import { type EmployeeDisplayTable } from '@/types/employee.model';

/**
 * Global data provider that populates the shift categories context
 * with data fetched from the server. This ensures all dashboard pages
 * have access to roles, shift categories, and locations.
 */
export default function DashboardDataProvider({
  children,
  roles,
  shiftCategories,
  locations,
  shiftCategoriesByLocation,
  locationShiftCategories, // NEW
  employee,
}: Readonly<{
  children: React.ReactNode;
  roles: Role[];
  shiftCategories: ShiftCategory[];
  locations: Location[];
  shiftCategoriesByLocation?: ShiftCategory[];
  locationShiftCategories: LocationShiftCategoryRaw[]; // NEW
  employee: EmployeeDisplayTable;
}>) {
  const { setData } = useShiftCategoriesContext();
  const { setData: setEmployeeData } = useEmployeeContext();

  useEffect(() => {
    setData({
      roles,
      shiftCategories,
      locations,
      shiftCategoriesByLocation,
      locationShiftCategories, // NEW
    });
  }, [
    roles,
    shiftCategories,
    locations,
    shiftCategoriesByLocation,
    locationShiftCategories,
    setData,
  ]);

  useEffect(() => {
    setEmployeeData({
      employee,
    });
  }, [employee, setEmployeeData]);

  return children;
}
