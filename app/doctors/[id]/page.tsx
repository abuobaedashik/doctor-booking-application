'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase, Doctor } from '@/lib/supabase';
import { GraduationCap, Stethoscope, Clock, IdCard, MapPin, DollarSign, Calendar, CircleCheck as CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function DoctorDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const doctorId = params.id as string;

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasBooked, setHasBooked] = useState(false);

  useEffect(() => {
    if (doctorId) {
      fetchDoctor();
      checkIfBooked();
    }
  }, [doctorId]);

  const fetchDoctor = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('doctors')
      .select('*')
      .eq('id', doctorId)
      .maybeSingle();

    if (data && !error) {
      setDoctor(data);
    } else {
      router.push('/404');
    }
    setLoading(false);
  };

  const checkIfBooked = async () => {
    const { data } = await supabase
      .from('appointments')
      .select('*')
      .eq('doctor_id', doctorId)
      .eq('status', 'confirmed')
      .maybeSingle();

    setHasBooked(!!data);
  };

  const getTodayDay = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  };

  const isAvailableToday = () => {
    if (!doctor) return false;
    return doctor.availability.includes(getTodayDay());
  };

  const handleBookAppointment = async () => {
    if (hasBooked) {
      toast.error('You already have an appointment with this doctor!');
      return;
    }

    const { data, error } = await supabase
      .from('appointments')
      .insert({
        doctor_id: doctorId,
        patient_name: 'guest',
        status: 'confirmed',
      })
      .select()
      .single();

    if (data && !error) {
      toast.success(`Appointment booked with ${doctor?.name}!`);
      setHasBooked(true);
      setTimeout(() => {
        router.push('/bookings');
      }, 1500);
    } else {
      toast.error('Failed to book appointment. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-4xl mx-auto h-96 animate-pulse bg-gray-100" />
      </div>
    );
  }

  if (!doctor) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <CardTitle className="text-3xl">Doctor Profile Details</CardTitle>
          <p className="text-blue-100 mt-2">Excellence in healthcare, dedication to patients</p>
        </CardHeader>

        <CardContent className="p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden border-4 border-gray-100 shadow-lg">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{doctor.name}</h2>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Education</p>
                      <p className="text-gray-600">{doctor.education}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Stethoscope className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Speciality</p>
                      <Badge variant="secondary" className="mt-1">
                        {doctor.speciality}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Designation</p>
                      <p className="text-gray-600">{doctor.designation}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Workplace</p>
                      <p className="text-gray-600">{doctor.workplace}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Experience</p>
                      <p className="text-gray-600">{doctor.experience}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <IdCard className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Registration Number</p>
                      <p className="text-gray-600">{doctor.registration_number}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Consultation Fee</p>
                      <p className="text-gray-900 font-bold text-xl">₹{doctor.fee}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900 text-lg">Availability</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {doctor.availability.map((day) => (
                    <Badge
                      key={day}
                      variant={day === getTodayDay() ? 'default' : 'outline'}
                      className={
                        day === getTodayDay() ? 'bg-green-600 hover:bg-green-700' : ''
                      }
                    >
                      {day}
                    </Badge>
                  ))}
                </div>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900 mb-1">
                        Book Appointment
                      </h3>
                      <div className="flex items-center gap-2">
                        {isAvailableToday() ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-green-700 font-medium">
                              Available Today
                            </span>
                          </>
                        ) : (
                          <span className="text-sm text-orange-700 font-medium">
                            Not available today
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleBookAppointment}
                    disabled={hasBooked}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    size="lg"
                  >
                    {hasBooked ? 'Already Booked' : 'Book Now'}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
