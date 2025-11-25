import { useState } from 'react';
import { ArrowLeft, Camera } from 'lucide-react';
import { CameraCapture } from './CameraCapture';

interface NewDetectionProps {
  onClose: () => void;
}

interface DetectionResult {
  diagnosis: string;
  status: 'normal' | 'warning' | 'alert';
  confidence: number;
  attentionMapUrl?: string;
  explanation?: string;
}

export function NewDetection({ onClose }: NewDetectionProps) {
  const [step, setStep] = useState<'form' | 'camera' | 'results'>('form');
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: '',
    recordNumber: ''
  });
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);

  const handleSaveResults = async () => {
    // TODO: Guardar resultados en API
    // const response = await fetch('/api/detections', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ ...formData, ...detectionResult })
    // });
    // if (response.ok) onClose();
    
    onClose();
  };

  if (step === 'camera') {
    return (
      <CameraCapture
        onBack={() => setStep('form')}
        onCapture={(result) => {
          setDetectionResult(result);
          setStep('results');
        }}
        patientData={formData}
      />
    );
  }

  if (step === 'results' && detectionResult) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 h-full overflow-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2} />
          </button>
          <h1 className="text-2xl tracking-tight text-gray-900">Resultados</h1>
        </div>

        <div className="max-w-4xl">
          <div className="bg-[#001F54] rounded-[28px] p-5 mb-6 shadow-lg">
            <p className="text-sm text-blue-200 mb-1">Paciente</p>
            <p className="text-xl text-white tracking-tight mb-2">{formData.patientName}</p>
            <p className="text-sm text-blue-200">
              {formData.age} años • {formData.gender === 'male' ? 'Masculino' : 'Femenino'}
            </p>
          </div>

          <div className="bg-white rounded-[28px] p-6 mb-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-500 mb-2">Diagnóstico</p>
            <p className="text-2xl text-gray-900 tracking-tight mb-2">{detectionResult.diagnosis}</p>
            <div className="flex items-center gap-2 mt-3">
              <div className={`w-2 h-2 rounded-full ${
                detectionResult.status === 'normal' ? 'bg-green-600' :
                detectionResult.status === 'warning' ? 'bg-yellow-600' : 'bg-red-600'
              }`}></div>
              <p className={`text-sm ${
                detectionResult.status === 'normal' ? 'text-green-700' :
                detectionResult.status === 'warning' ? 'text-yellow-700' : 'text-red-700'
              }`}>
                Confianza: {detectionResult.confidence}%
              </p>
            </div>
          </div>

          {detectionResult.attentionMapUrl && (
            <div className="mb-6">
              <h2 className="text-lg tracking-tight text-gray-900 mb-3 ml-1">Mapa de Atención</h2>
              <div className="relative rounded-[28px] overflow-hidden bg-gray-100 aspect-video shadow-sm border border-gray-200">
                <img src={detectionResult.attentionMapUrl} alt="Mapa de atención" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 right-4 flex gap-2 text-xs">
                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-sm">
                    <div className="w-2.5 h-2.5 bg-red-600 rounded-full"></div>
                    <span className="text-gray-700">Alta</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-sm">
                    <div className="w-2.5 h-2.5 bg-yellow-600 rounded-full"></div>
                    <span className="text-gray-700">Media</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-sm">
                    <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>
                    <span className="text-gray-700">Baja</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {detectionResult.explanation && (
            <div className="bg-white rounded-[28px] p-6 mb-6 border border-gray-200 shadow-sm">
              <h2 className="text-lg tracking-tight text-gray-900 mb-3">Explicación del Análisis</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{detectionResult.explanation}</p>
            </div>
          )}

          <div className="space-y-3 pb-6">
            <button 
              onClick={handleSaveResults}
              className="w-full bg-[#001F54] hover:bg-[#00152E] active:bg-[#000A1A] text-white rounded-2xl py-5 transition-all shadow-lg"
            >
              <span className="tracking-tight">Guardar Resultados</span>
            </button>
            <button
              onClick={onClose}
              className="w-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-900 rounded-2xl py-5 transition-all"
            >
              <span className="tracking-tight">Volver al Inicio</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 h-full overflow-auto">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" strokeWidth={2} />
        </button>
        <h1 className="text-2xl tracking-tight text-gray-900">Nueva Detección</h1>
      </div>

      <div className="space-y-5 max-w-2xl">
        <div>
          <label className="block text-sm text-gray-600 mb-2 ml-1">
            Nombre del Paciente
          </label>
          <input
            type="text"
            value={formData.patientName}
            onChange={(e) =>
              setFormData({ ...formData, patientName: e.target.value })
            }
            className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#001F54] focus:bg-white transition-all"
            placeholder="Ingrese el nombre completo"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2 ml-1">Edad</label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#001F54] focus:bg-white transition-all"
            placeholder="Ingrese la edad"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2 ml-1">Género</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setFormData({ ...formData, gender: 'male' })}
              className={`py-4 rounded-2xl transition-all ${
                formData.gender === 'male'
                  ? 'bg-[#001F54] text-white shadow-md'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              Masculino
            </button>
            <button
              onClick={() => setFormData({ ...formData, gender: 'female' })}
              className={`py-4 rounded-2xl transition-all ${
                formData.gender === 'female'
                  ? 'bg-[#001F54] text-white shadow-md'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              Femenino
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-2 ml-1">
            Número de Expediente
          </label>
          <input
            type="text"
            value={formData.recordNumber}
            onChange={(e) =>
              setFormData({ ...formData, recordNumber: e.target.value })
            }
            className="w-full px-5 py-4 bg-gray-50 border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#001F54] focus:bg-white transition-all"
            placeholder="Opcional"
          />
        </div>

        <button
          onClick={() => setStep('camera')}
          disabled={!formData.patientName || !formData.age || !formData.gender}
          className="w-full bg-[#001F54] hover:bg-[#00152E] active:bg-[#000A1A] disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none text-white rounded-2xl py-5 flex items-center justify-center gap-2 transition-all mt-8 shadow-lg"
        >
          <Camera className="w-5 h-5" strokeWidth={2.5} />
          <span className="tracking-tight">Continuar a Captura</span>
        </button>
      </div>
    </div>
  );
}