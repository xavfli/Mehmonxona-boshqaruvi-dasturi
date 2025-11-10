"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BedDouble, CalendarCheck, DoorOpen, Users } from "lucide-react";
import { mockRooms, mockReservations } from "@/lib/mock-data";
import { useTranslation } from "@/hooks/use-translation";

export default function DashboardPage() {
  const { t } = useTranslation();

  const totalRooms = mockRooms.length;
  const availableRooms = mockRooms.filter(r => r.status === 'Available').length;
  const activeReservations = mockReservations.filter(r => r.status === 'Checked-in').length;
  const upcomingCheckins = mockReservations.filter(r => r.status === 'Confirmed' && r.checkIn >= new Date()).length;

  const stats = [
    { title: t('dashboard.totalRooms'), value: totalRooms, icon: BedDouble },
    { title: t('dashboard.availableRooms'), value: availableRooms, icon: DoorOpen },
    { title: t('dashboard.activeReservations'), value: activeReservations, icon: Users },
    { title: t('dashboard.upcomingCheckins'), value: upcomingCheckins, icon: CalendarCheck },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h1>
        <p className="text-muted-foreground">{t('dashboard.description')}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
