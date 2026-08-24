import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Search, Building2, CheckCircle, Navigation, Info } from 'lucide-react';
import { PSK_CENTRES } from '../data/mockData';
import { ALL_INDIAN_STATES } from '../data/indianStates';
import { PSKCentre } from '../types';
import { useLanguage } from '../utils/i18n';

export const AppointmentLocator: React.FC = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');

  const filteredCentres = PSK_CENTRES.filter((psk) => {
    const matchesState = selectedState === 'ALL' || psk.state.toUpperCase() === selectedState.toUpperCase();
    const matchesQuery =
      psk.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      psk.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      psk.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesQuery;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6" id="appointment-locator-view">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
            {t('nav_appointments', 'Appointment Availability Status')}
          </span>
          <span className="text-xs text-slate-500">Live PSK & POPSK Network Across India</span>
        </div>
        <h2 className="text-xl font-bold text-slate-900 mt-1">
          {t('psk_title', 'Find Passport Seva Kendra & Check Next Available Appointment Date')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
          {t('psk_subtitle', 'View real-time appointment availability across all 28 States and 8 Union Territories covering 500+ Passport Seva Kendras (PSK) and Post Office PSKs (POPSK).')}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by PSK Name, City, or Landmark (e.g. ITO, Lower Parel, Lalbagh, Jaipur)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          className="p-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold bg-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="ALL">All Indian States & UTs (36)</option>
          {ALL_INDIAN_STATES.map((st) => (
            <option key={st} value={st.toUpperCase()}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* PSK Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCentres.map((psk) => (
          <div
            key={psk.id}
            className="border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition bg-white flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{psk.name}</h3>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" /> {psk.city}, {psk.state}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    psk.type === 'PSK' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {psk.type}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-3 line-clamp-2">{psk.address}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Next Normal Slot</span>
                <span className="text-xs font-bold text-emerald-700">{psk.nextAvailableNormal}</span>
              </div>

              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Next Tatkaal Slot</span>
                <span className="text-xs font-bold text-orange-700">{psk.nextAvailableTatkaal}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span>Daily Capacity: <strong>{psk.dailyCapacity} slots</strong></span>
              <span className="text-blue-600 font-semibold flex items-center gap-1">
                <Clock className="w-3 h-3" /> 09:00 AM - 05:00 PM
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
