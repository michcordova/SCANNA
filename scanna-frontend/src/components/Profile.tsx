import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Building, Calendar, LogOut, Shield } from 'lucide-react';

interface ProfileProps {
  onLogout: () => void;
}

interface DoctorInfo {
  name: string;
  specialty: string;
  email: string;
  phone: string;
  license: string;
  hospital: string;
  location: string;
  joinDate: string;
  initials: string;
}

export function Profile({ onLogout }: ProfileProps) {
  const [doctorInfo, setDoctorInfo] = useState<DoctorInfo>({
    name: '',
    specialty: '',
    email: '',
    phone: '',
    license: '',
    hospital: '',
    location: '',
    joinDate: '',
    initials: ''
  });

  useEffect(() => {
    // TODO: Cargar información del doctor desde API
    // fetch('/api/user/profile')
    //   .then(res => res.json())
    //   .then(data => setDoctorInfo(data));
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8 lg:mb-10">
        <h1 className="text-2xl lg:text-3xl tracking-tight text-gray-900 mb-1">Perfil</h1>
        <p className="text-sm text-gray-500">Información personal y configuración</p>
      </div>

      <div className="bg-white rounded-[24px] lg:rounded-[28px] p-6 lg:p-8 mb-6 border border-gray-200 shadow-sm max-w-2xl">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6">
          <div className="w-20 h-20 bg-[#001F54] rounded-full flex items-center justify-center shadow-md">
            <span className="text-2xl text-white tracking-tight">{doctorInfo.initials}</span>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl lg:text-2xl text-gray-900 tracking-tight mb-1">{doctorInfo.name}</h2>
            <p className="text-gray-600 mb-2">{doctorInfo.specialty}</p>
            <p className="text-sm text-gray-500">Cédula Profesional: {doctorInfo.license}</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-4xl">
        <div>
          <h2 className="text-lg tracking-tight text-gray-900 mb-3 ml-1">Información de Contacto</h2>
          <div className="space-y-2">
            <div className="bg-white rounded-[18px] lg:rounded-[20px] p-4 lg:p-5 flex items-center gap-4 border border-gray-200 shadow-sm">
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-gray-600" strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500 mb-0.5">Email</p>
                <p className="text-gray-900 tracking-tight truncate">{doctorInfo.email}</p>
              </div>
            </div>

            <div className="bg-white rounded-[18px] lg:rounded-[20px] p-4 lg:p-5 flex items-center gap-4 border border-gray-200 shadow-sm">
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-gray-600" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Teléfono</p>
                <p className="text-gray-900 tracking-tight">{doctorInfo.phone}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg tracking-tight text-gray-900 mb-3 ml-1">Información Laboral</h2>
          <div className="space-y-2">
            <div className="bg-white rounded-[18px] lg:rounded-[20px] p-4 lg:p-5 flex items-center gap-4 border border-gray-200 shadow-sm">
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Building className="w-5 h-5 text-gray-600" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Hospital</p>
                <p className="text-gray-900 tracking-tight">{doctorInfo.hospital}</p>
              </div>
            </div>

            <div className="bg-white rounded-[18px] lg:rounded-[20px] p-4 lg:p-5 flex items-center gap-4 border border-gray-200 shadow-sm">
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-gray-600" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Ubicación</p>
                <p className="text-gray-900 tracking-tight">{doctorInfo.location}</p>
              </div>
            </div>

            <div className="bg-white rounded-[18px] lg:rounded-[20px] p-4 lg:p-5 flex items-center gap-4 border border-gray-200 shadow-sm">
              <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-gray-600" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-0.5">Fecha de Registro</p>
                <p className="text-gray-900 tracking-tight">{doctorInfo.joinDate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 max-w-4xl">
        <h2 className="text-lg tracking-tight text-gray-900 mb-3 ml-1">Configuración</h2>
        <div className="space-y-2">
          <button className="w-full bg-white rounded-[18px] lg:rounded-[20px] p-4 lg:p-5 flex items-center gap-4 hover:bg-gray-50 transition-colors text-left border border-gray-200 shadow-sm">
            <div className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-gray-600" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="text-gray-900 tracking-tight">Privacidad y Seguridad</p>
            </div>
          </button>
        </div>
      </div>

      <div className="mt-8 max-w-4xl hidden lg:block">
        <button
          onClick={onLogout}
          className="w-full lg:w-auto px-8 py-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl transition-all flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" strokeWidth={2} />
          <span className="tracking-tight">Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
}
