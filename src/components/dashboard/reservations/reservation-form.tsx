"use client";

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { useTranslation } from '@/hooks/use-translation';
import type { Reservation, ReservationStatus, Room } from '@/lib/types';
import { mockRooms } from '@/lib/mock-data';

interface ReservationFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (data: Reservation) => void;
  reservation: Reservation | null;
  availableRooms: Room[];
}

const formSchema = z.object({
  id: z.string().optional(),
  guestName: z.string().min(1, 'Guest name is required'),
  roomId: z.string().min(1, 'Room is required'),
  checkIn: z.date({ required_error: 'Check-in date is required.' }),
  checkOut: z.date({ required_error: 'Check-out date is required.' }),
  status: z.enum(['Confirmed', 'Checked-in', 'Checked-out', 'Cancelled']),
}).refine(data => data.checkOut > data.checkIn, {
  message: 'Check-out date must be after check-in date.',
  path: ['checkOut'],
});


export default function ReservationForm({ isOpen, onOpenChange, onSave, reservation, availableRooms }: ReservationFormProps) {
  const { t } = useTranslation();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (isOpen) {
        if (reservation) {
            form.reset({
              ...reservation,
              checkIn: new Date(reservation.checkIn),
              checkOut: new Date(reservation.checkOut)
            });
        } else {
            form.reset({
                guestName: '',
                roomId: undefined,
                checkIn: undefined,
                checkOut: undefined,
                status: 'Confirmed',
            });
        }
    }
  }, [reservation, form, isOpen]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const room = mockRooms.find(r => r.id === values.roomId);
    if (!room) return;

    const reservationData: Reservation = {
      ...values,
      id: reservation?.id || '',
      roomNumber: room.roomNumber,
    };
    onSave(reservationData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{reservation ? t('reservations.form.editTitle') : t('reservations.form.addTitle')}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField control={form.control} name="guestName" render={({ field }) => (
              <FormItem><FormLabel>{t('reservations.form.guestName')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="roomId" render={({ field }) => (
              <FormItem><FormLabel>{t('reservations.form.room')}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a room" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {availableRooms.map((room) => (
                      <SelectItem key={room.id} value={room.id}>{`${room.roomNumber} (${t(`rooms.form.types.${room.type.toLowerCase()}`)}) - $${room.price}`}</SelectItem>
                    ))}
                  </SelectContent>
                </Select><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="checkIn" render={({ field }) => (
              <FormItem className="flex flex-col"><FormLabel>{t('reservations.form.checkInDate')}</FormLabel>
                <Popover><PopoverTrigger asChild>
                    <FormControl>
                      <Button variant="outline" className={cn('pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                  </PopoverContent>
                </Popover><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="checkOut" render={({ field }) => (
              <FormItem className="flex flex-col"><FormLabel>{t('reservations.form.checkOutDate')}</FormLabel>
                <Popover><PopoverTrigger asChild>
                    <FormControl>
                      <Button variant="outline" className={cn('pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                  </PopoverContent>
                </Popover><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="status" render={({ field }) => (
              <FormItem><FormLabel>{t('reservations.form.status')}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a status" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {(['Confirmed', 'Checked-in', 'Checked-out', 'Cancelled'] as ReservationStatus[]).map((status) => (
                      <SelectItem key={status} value={status}>{t(`reservations.form.statuses.${status.toLowerCase().replace('-', '')}`)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select><FormMessage /></FormItem>
            )}/>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
              <Button type="submit">{t('common.save')}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
