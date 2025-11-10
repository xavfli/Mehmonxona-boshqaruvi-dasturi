"use client";

import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, PlusCircle, ArrowUpDown } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { mockReservations, mockRooms } from '@/lib/mock-data';
import type { Reservation, Room } from '@/lib/types';
import ReservationForm from '@/components/dashboard/reservations/reservation-form';
import { format } from 'date-fns';

type SortKey = keyof Reservation;

export default function ReservationsPage() {
  const { t } = useTranslation();
  const [reservations, setReservations] = useState<Reservation[]>(mockReservations);
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [filter, setFilter] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  const sortedAndFilteredReservations = useMemo(() => {
    let sortableItems = [...reservations];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems.filter((res) =>
      res.guestName.toLowerCase().includes(filter.toLowerCase())
    );
  }, [reservations, filter, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const handleAdd = () => {
    setSelectedReservation(null);
    setIsFormOpen(true);
  };

  const handleEdit = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setIsFormOpen(true);
  };
  
  const handleSave = (reservation: Reservation) => {
    if (selectedReservation) {
      setReservations(reservations.map(r => r.id === reservation.id ? reservation : r));
    } else {
      setReservations([...reservations, { ...reservation, id: `RES${Math.floor(Math.random() * 1000)}` }]);
    }
    setIsFormOpen(false);
    setSelectedReservation(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('reservations.title')}</h1>
        <p className="text-muted-foreground">{t('reservations.description')}</p>
      </div>
      <div className="flex justify-between items-center">
        <Input
          placeholder={t('reservations.filterPlaceholder')}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-sm"
        />
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          {t('reservations.addReservation')}
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead><Button variant="ghost" onClick={() => requestSort('guestName')}>{t('reservations.table.guestName')} <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
              <TableHead><Button variant="ghost" onClick={() => requestSort('roomNumber')}>{t('reservations.table.roomNumber')} <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
              <TableHead><Button variant="ghost" onClick={() => requestSort('checkIn')}>{t('reservations.table.checkIn')} <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
              <TableHead><Button variant="ghost" onClick={() => requestSort('checkOut')}>{t('reservations.table.checkOut')} <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
              <TableHead><Button variant="ghost" onClick={() => requestSort('status')}>{t('reservations.table.status')} <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
              <TableHead>{t('reservations.table.actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedAndFilteredReservations.map((res) => (
              <TableRow key={res.id}>
                <TableCell>{res.guestName}</TableCell>
                <TableCell>{res.roomNumber}</TableCell>
                <TableCell>{format(res.checkIn, 'PPP')}</TableCell>
                <TableCell>{format(res.checkOut, 'PPP')}</TableCell>
                <TableCell>{t(`reservations.form.statuses.${res.status.toLowerCase().replace('-', '')}`)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(res)}>{t('rooms.actions.edit')}</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ReservationForm
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSave={handleSave}
        reservation={selectedReservation}
        availableRooms={rooms.filter(r => r.status === 'Available')}
      />
    </div>
  );
}
