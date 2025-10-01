import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Stethoscope, Clock, IdCard } from 'lucide-react';
import { Doctor } from '@/lib/supabase';

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-56 w-full bg-gray-100">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          className="object-cover"
        />
      </div>
      <CardContent className="p-6 space-y-3">
        <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>

        <div className="space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <GraduationCap className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <span className="text-gray-600">{doctor.education}</span>
          </div>

          <div className="flex items-center gap-2">
            <Stethoscope className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <Badge variant="secondary">{doctor.speciality}</Badge>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <span className="text-gray-600">{doctor.experience} experience</span>
          </div>

          <div className="flex items-center gap-2">
            <IdCard className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <span className="text-gray-600 text-xs">{doctor.registration_number}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
          <Link href={`/doctors/${doctor.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
