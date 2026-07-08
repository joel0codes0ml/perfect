import { useState, useEffect } from 'react';
import { Shield, Eye, Calendar, User, Phone, MapPin, CheckCircle, Clock, Trash2, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';

interface BookingsDashboardProps {
  refreshTrigger: number;
}

export default function BookingsDashboard({ refreshTrigger }: BookingsDashboardProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Load bookings from localStorage
  const loadBookings = () => {
    const localData = localStorage.getItem('perfect_bookings');
    if (localData) {
      setBookings(JSON.parse(localData));
    } else {
      // Seed default mock bookings for visual richness if local storage is blank
      const seedBookings: Booking[] = [
        {
          id: 'seed-1',
          fullName: 'Asha Kamau',
          phoneNumber: '+254 712 111 222',
          email: 'asha.kamau@gmail.com',
          serviceNeeded: 'Sofa Cleaning',
          location: 'Kilimani, Nairobi',
          preferredDate: '2026-07-10',
          message: 'Need urgent deep-extraction and sanitization for a 5-seater fabric sofa that has beverage stains.',
          status: 'Confirmed',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        },
        {
          id: 'seed-2',
          fullName: 'Newton Shikutwa',
          phoneNumber: '+254 733 999 888',
          email: 'newton.shikutwa@outlook.com',
          serviceNeeded: 'Carpet Cleaning',
          location: 'Westlands, Nairobi',
          preferredDate: '2026-07-12',
          message: 'Large wall-to-wall carpet shampooing in our residential flat.',
          status: 'Pending',
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        }
      ];
      localStorage.setItem('perfect_bookings', JSON.stringify(seedBookings));
      setBookings(seedBookings);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [refreshTrigger]);

  const handleUpdateStatus = (id: string, newStatus: Booking['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    localStorage.setItem('perfect_bookings', JSON.stringify(updated));
    setBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    const filtered = bookings.filter(b => b.id !== id);
    localStorage.setItem('perfect_bookings', JSON.stringify(filtered));
    setBookings(filtered);
  };

  const handleResetData = () => {
    localStorage.removeItem('perfect_bookings');
    loadBookings();
  };

  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'Confirmed':
        return <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-md font-bold">Confirmed</span>;
      case 'Completed':
        return <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-md font-bold">Completed</span>;
      case 'Cancelled':
        return <span className="bg-rose-100 text-rose-800 text-xs px-2.5 py-1 rounded-md font-bold">Cancelled</span>;
      default:
        return <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-bold">Pending</span>;
    }
  };

  return (
    <section className="py-12 bg-slate-900 border-t border-slate-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toggle Panel Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <div className="bg-brand-green/10 text-brand-green p-3 rounded-2xl border border-brand-green/20">
              <Shield className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg">Admin Bookings Panel</h3>
              <p className="text-slate-400 text-xs">Simulated administrative dashboard for tracking client submissions in real-time.</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsAdminOpen(!isAdminOpen)}
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 px-6 rounded-xl border border-slate-700 transition-colors text-sm flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <Eye className="h-4.5 w-4.5 text-brand-green" />
            <span>{isAdminOpen ? 'Close Dashboard' : 'Open Dashboard'}</span>
            <span className="bg-brand-green text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-1 font-mono">
              {bookings.length}
            </span>
          </button>
        </div>

        {/* Collapsible Panel Content */}
        <AnimatePresence>
          {isAdminOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 pt-8 border-t border-slate-800 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-display font-bold text-base sm:text-lg text-slate-200">
                  Client Booking Submissions ({bookings.length})
                </h4>
                <button
                  onClick={handleResetData}
                  className="text-slate-400 hover:text-rose-400 text-xs font-semibold flex items-center space-x-1 transition-colors"
                >
                  <Database className="h-3.5 w-3.5" />
                  <span>Reset & Seed Default Data</span>
                </button>
              </div>

              {bookings.length === 0 ? (
                <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-sm italic">
                  No bookings submitted yet. Submit the "Request a Free Quote" form above to see your details appear here in real-time!
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {bookings.map((book) => (
                    <motion.div
                      key={book.id}
                      layout
                      className="bg-slate-800/60 border border-slate-800 p-6 rounded-[2rem] flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-display font-bold text-slate-100 text-base">{book.fullName}</p>
                            <p className="text-[11px] text-slate-400 font-mono mt-0.5">ID: {book.id}</p>
                          </div>
                          {getStatusBadge(book.status)}
                        </div>

                        {/* Booking properties */}
                        <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                          <div className="flex items-center space-x-2 bg-slate-900/40 p-2 rounded-lg">
                            <Phone className="h-3.5 w-3.5 text-brand-green" />
                            <span className="truncate">{book.phoneNumber}</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-slate-900/40 p-2 rounded-lg">
                            <MapPin className="h-3.5 w-3.5 text-brand-green" />
                            <span className="truncate">{book.location}</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-slate-900/40 p-2 rounded-lg">
                            <Calendar className="h-3.5 w-3.5 text-brand-green" />
                            <span>{book.preferredDate}</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-slate-900/40 p-2 rounded-lg">
                            <Clock className="h-3.5 w-3.5 text-brand-green" />
                            <span className="truncate font-bold text-white">{book.serviceNeeded}</span>
                          </div>
                        </div>

                        {/* Client message */}
                        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
                          <p className="font-semibold text-[10px] uppercase text-slate-500 mb-1">Message:</p>
                          <p className="leading-relaxed italic">"{book.message}"</p>
                        </div>
                      </div>

                      {/* Admin action row */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                        <div className="flex items-center space-x-2">
                          {book.status === 'Pending' && (
                            <button
                              onClick={() => handleUpdateStatus(book.id, 'Confirmed')}
                              className="bg-emerald-600/20 hover:bg-emerald-600 hover:text-white text-emerald-400 text-xs py-1.5 px-3 rounded-lg font-bold border border-emerald-600/30 transition-all cursor-pointer"
                            >
                              Confirm
                            </button>
                          )}
                          {book.status === 'Confirmed' && (
                            <button
                              onClick={() => handleUpdateStatus(book.id, 'Completed')}
                              className="bg-blue-600/20 hover:bg-blue-600 hover:text-white text-blue-400 text-xs py-1.5 px-3 rounded-lg font-bold border border-blue-600/30 transition-all cursor-pointer"
                            >
                              Complete
                            </button>
                          )}
                          {book.status !== 'Cancelled' && (
                            <button
                              onClick={() => handleUpdateStatus(book.id, 'Cancelled')}
                              className="bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-xs py-1.5 px-3 rounded-lg font-bold transition-all cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                        </div>

                        <button
                          onClick={() => handleDeleteBooking(book.id)}
                          className="text-slate-500 hover:text-rose-400 p-2 transition-colors"
                          title="Delete Booking Request"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
