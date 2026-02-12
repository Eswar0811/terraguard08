
import React from 'react';
import { MapPin, Navigation, Mountain, Calendar, Layers, ShieldCheck } from 'lucide-react';
import { LocationInfo } from '../types';

interface LocationDetailsProps {
  location: LocationInfo;
}

const LocationDetails: React.FC<LocationDetailsProps> = ({ location }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-bold text-gray-900">Deployment Node</h3>
        </div>
        <span className="text-[9px] font-black bg-blue-50 text-blue-600 px-2 py-1 rounded">ACTIVE</span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-start gap-2.5">
          <div className="p-1.5 bg-gray-50 rounded-lg shrink-0">
            <Navigation className="w-3.5 h-3.5 text-gray-400" />
          </div>
          <div className="flex-1">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Designation</p>
            <p className="text-xs font-bold text-gray-900 leading-none mt-0.5">{location.siteName}</p>
            <p className="text-[10px] text-gray-500 font-medium">{location.subRegion}, {location.region}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-y border-gray-50 py-3">
          <div>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Lat/Long</p>
            <p className="text-[10px] font-mono font-bold text-gray-700 leading-none mt-1">{location.coordinates}</p>
          </div>
          <div>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Altitude</p>
            <p className="text-xs font-bold text-gray-900 leading-none mt-1">{location.elevation}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="flex items-center gap-2">
            <Layers className="w-3 h-3 text-gray-400" />
            <div>
              <p className="text-[8px] font-black text-gray-400 uppercase">Geology</p>
              <p className="text-[10px] font-bold text-gray-800">{location.geologyType}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-gray-400" />
            <div>
              <p className="text-[8px] font-black text-gray-400 uppercase">Class</p>
              <p className="text-[10px] font-bold text-gray-800">High Risk</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-gray-900 rounded-xl">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] font-black text-blue-400 uppercase">Uplink Status</span>
          <div className="flex gap-0.5">
            <div className="w-1 h-3 bg-emerald-500 rounded-sm" />
            <div className="w-1 h-3 bg-emerald-500 rounded-sm" />
            <div className="w-1 h-3 bg-emerald-500/30 rounded-sm" />
          </div>
        </div>
        <p className="text-[9px] text-gray-400 font-medium">Sat-Link-B (CBE-R12) • 45ms</p>
      </div>
    </div>
  );
};

export default LocationDetails;
