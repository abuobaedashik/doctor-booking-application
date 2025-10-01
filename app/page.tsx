'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DoctorCard from '@/components/DoctorCard';
import { supabase, Doctor } from '@/lib/supabase';
import { Users, Heart, Award, Building2 } from 'lucide-react';
import CountUp from 'react-countup';

export default function HomePage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('doctors')
      .select('*')
      .order('created_at', { ascending: true });

    if (data && !error) {
      setDoctors(data);
    }
    setLoading(false);
  };

  const displayedDoctors = showAll ? doctors : doctors.slice(0, 6);

  const stats = [
    { icon: Users, number: 1200, label: 'Happy Patients', color: 'text-blue-600' },
    { icon: Heart, number: 150, label: 'Expert Doctors', color: 'text-red-600' },
    { icon: Award, number: 25, label: 'Years Experience', color: 'text-yellow-600' },
    { icon: Building2, number: 50, label: 'Hospital Rooms', color: 'text-green-600' },
  ];

  return (
    <div>
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 border-b-4 border-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="absolute -left-20 top-0 hidden lg:block">
              <Image
                src="https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Medical Professional"
                width={180}
                height={180}
                className="rounded-full border-4 border-white shadow-xl"
              />
            </div>

            <div className="absolute -right-20 bottom-0 hidden lg:block">
              <Image
                src="https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Healthcare"
                width={180}
                height={180}
                className="rounded-full border-4 border-white shadow-xl"
              />
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Your Health, Our{' '}
                <span className="text-blue-600">Priority</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Connect with experienced medical professionals and book appointments seamlessly.
                Quality healthcare is just a click away.
              </p>
              <div className="flex flex-wrap gap-4 justify-center pt-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8">
                  Book Appointment
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="doctors" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Doctors
            </h2>
            <p className="text-lg text-gray-600">
              Our team of highly qualified medical professionals is dedicated to providing
              exceptional care and personalized treatment for every patient.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-96 animate-pulse bg-gray-100" />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>

              {!showAll && doctors.length > 6 && (
                <div className="text-center mt-12">
                  <Button
                    size="lg"
                    onClick={() => setShowAll(true)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Show All Doctors ({doctors.length})
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-lg text-blue-100">
              Trusted by thousands for quality healthcare services
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-xl transition-shadow">
                <stat.icon className={`h-12 w-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  <CountUp end={stat.number} duration={2.5} suffix="+" />
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
