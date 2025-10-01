'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase, Appointment } from '@/lib/supabase';
import { toast } from 'sonner';
import { GraduationCap, Stethoscope, DollarSign, Calendar, Chrome as Home, Circle as XCircle } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function BookingsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        doctors (*)
      `)
      .eq('status', 'confirmed')
      .order('created_at', { ascending: false });

    if (data && !error) {
      setAppointments(data);
    }
    setLoading(false);
  };

  const handleCancelAppointment = async (appointmentId: string, doctorName: string) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', appointmentId);

    if (!error) {
      toast.success(`Appointment with ${doctorName} cancelled successfully!`);
      setAppointments(appointments.filter((apt) => apt.id !== appointmentId));
    } else {
      toast.error('Failed to cancel appointment. Please try again.');
    }
  };

  const chartData = appointments.map((apt) => ({
    name: apt.doctors?.name.split(' ').slice(-1)[0] || 'Doctor',
    fee: apt.doctors?.fee || 0,
  }));

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="h-48 animate-pulse bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20">
        <Card className="max-w-2xl mx-auto text-center p-12">
          <Calendar className="h-20 w-20 text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">No Appointments Yet</h2>
          <p className="text-gray-600 mb-6">
            You haven't booked any appointments. Explore our expert doctors and book your first
            appointment today.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link href="/">
              <Home className="h-5 w-5 mr-2" />
              Go to Homepage
            </Link>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Appointments</h1>
          <p className="text-gray-600">Manage your upcoming medical appointments</p>
        </div>

        {chartData.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Appointment Fees Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="fee" fill="#2563eb" name="Consultation Fee (₹)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {appointments.map((appointment) => {
            const doctor = appointment.doctors;
            if (!doctor) return null;

            return (
              <Card key={appointment.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="relative w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden border-2 border-gray-100">
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-grow space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-1">
                            {doctor.name}
                          </h3>
                          <Badge variant="secondary" className="mb-2">
                            Confirmed
                          </Badge>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-blue-600 flex-shrink-0" />
                          <span className="text-gray-600">{doctor.education}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Stethoscope className="h-4 w-4 text-blue-600 flex-shrink-0" />
                          <span className="text-gray-600">{doctor.speciality}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-blue-600 flex-shrink-0" />
                          <span className="text-gray-900 font-semibold">
                            ₹{doctor.fee}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-blue-600 flex-shrink-0" />
                          <span className="text-gray-600">
                            {new Date(appointment.booking_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="bg-gray-50 p-4">
                  <Button
                    variant="destructive"
                    onClick={() => handleCancelAppointment(appointment.id, doctor.name)}
                    className="w-full sm:w-auto"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Cancel Appointment
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Total Appointments: <span className="font-bold">{appointments.length}</span>
          </p>
          <Button asChild variant="outline">
            <Link href="/">Book Another Appointment</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
