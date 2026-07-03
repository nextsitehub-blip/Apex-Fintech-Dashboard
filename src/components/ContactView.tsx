import React, { useState } from 'react';
import { 
  Mail, Phone, Clock, MapPin, CheckCircle, Calendar, 
  ArrowRight, Shield, Globe, Star, Users
} from 'lucide-react';

export default function ContactView() {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [volume, setVolume] = useState('10M_TO_100M');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Scheduler state
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [schedulerBooked, setSchedulerBooked] = useState(false);

  const availableDays = [
    { name: "Mon", date: "Jul 6" },
    { name: "Tue", date: "Jul 7" },
    { name: "Wed", date: "Jul 8" },
    { name: "Thu", date: "Jul 9" },
    { name: "Fri", date: "Jul 10" }
  ];

  const times = ["09:00 AM EST", "11:00 AM EST", "02:00 PM EST", "04:00 PM EST"];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  const handleBookSchedule = () => {
    if (!selectedDay || !selectedTime) return;
    setSchedulerBooked(true);
  };

  return (
    <section id="contact-view-page" className="py-24 bg-[#09090B] px-6 md:px-8 relative min-h-screen">
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#00E676]/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Editorial Contact Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
            <span className="font-mono text-[9px] font-bold text-white tracking-widest uppercase">Apex Relations Desk</span>
          </div>
          
          <h1 className="font-sans font-bold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Connect with our Liquidity Desk
          </h1>
          
          <p className="font-sans text-sm text-[#B5B5B5] leading-relaxed max-w-2xl mx-auto">
            Schedule a white-glove architectural session to optimize your company's unallocated yield swept pipelines. Or initiate general inquiry routing below.
          </p>
        </div>

        {/* Form and Calendar Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Glass Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#111113] border border-white/6 rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-60 h-60 bg-[#3B82F6]/[0.01] rounded-full blur-[80px]" />

            <div>
              <h3 className="font-sans font-bold text-base text-white mb-6 flex items-center gap-2">
                <Globe className="w-4.5 h-4.5 text-[#00E676]" /> Initiate Integration Routing
              </h3>

              {formSubmitted ? (
                <div className="bg-[#00E676]/10 border border-[#00E676]/20 rounded-xl p-5 text-left mb-6 animate-scale-up">
                  <div className="w-10 h-10 rounded-full bg-[#00E676]/10 border border-[#00E676]/40 flex items-center justify-center mb-3 text-[#00E676]">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <h4 className="font-sans font-bold text-sm text-white">Route Request Broadcasted</h4>
                  <span className="font-mono text-[9px] text-[#00E676] block mt-0.5">ESTIMATED RESPONSE TIMEFRAME: &lt;10 MINUTES</span>
                  <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-2">
                    Our sovereign relations desk has logged your company metrics. An integration partner will connect shortly via your verified corporate email coordinate.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">Corporate Officer Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Marcus Sterling"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">Verified Corporate Email</label>
                      <input
                        type="email"
                        required
                        placeholder="m.sterling@co.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">Estimated Monthly Clearing Volume</label>
                    <select
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all"
                    >
                      <option value="UNDER_10M">Under $10M Monthly Volume</option>
                      <option value="10M_TO_100M">$10M to $100M Monthly Volume</option>
                      <option value="OVER_100M">Over $100M Monthly Volume (Sovereign Tier)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">System Architecture Requirements</label>
                    <textarea
                      rows={4}
                      placeholder="Specify unallocated cash targets, ERP integration types, or necessary currency corridors (e.g. USD to EUR)..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00E676] to-[#3B82F6] text-[#09090B] font-sans text-xs font-bold tracking-wider transition-all hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_15px_rgba(0,230,118,0.15)]"
                  >
                    Submit Secure Request <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Quick trust metrics block */}
            <div className="border-t border-white/5 pt-4 mt-6 grid grid-cols-2 gap-4 font-mono text-[9px] text-[#B5B5B5]/40 uppercase text-left">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#00E676]" />
                <span>RESTRICTED CUSTODY PROTECTED</span>
              </div>
              <div className="flex items-center gap-1.5 justify-end">
                <Users className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>150+ TRUSTEE CORPORATES ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Meeting Scheduler Widget (5 cols) */}
          <div className="lg:col-span-5 bg-[#111113] border border-white/6 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-60 h-60 bg-emerald-500/[0.01] rounded-full blur-[80px]" />

            <div>
              <h3 className="font-sans font-bold text-base text-white mb-1.5 flex items-center gap-2">
                <Calendar className="w-4.5 h-4.5 text-[#3B82F6]" /> Dynamic Scheduler
              </h3>
              <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mb-6">
                Lock in a 30-minute platform live review session with a clearing engineer instantly.
              </p>

              {schedulerBooked ? (
                <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 rounded-xl p-5 text-left animate-scale-up">
                  <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/40 flex items-center justify-center mb-3 text-[#3B82F6]">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <h4 className="font-sans font-bold text-sm text-white">Consulation Lock-In Confirmed</h4>
                  <span className="font-mono text-[9px] text-[#3B82F6] block mt-0.5 uppercase">DATE MATCHED: {selectedDay} • {selectedTime}</span>
                  <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-2">
                    A secure calendar invitation has been generated and dispatched to your verified corporate mailbox.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Calendar row */}
                  <div>
                    <span className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest mb-2 font-semibold">Select Target Day (Jul)</span>
                    <div className="grid grid-cols-5 gap-2">
                      {availableDays.map((day) => (
                        <button
                          type="button"
                          key={day.date}
                          onClick={() => setSelectedDay(day.date)}
                          className={`border rounded-lg py-2 text-center transition-all cursor-pointer ${
                            selectedDay === day.date 
                              ? 'bg-[#00E676]/10 border-[#00E676] text-[#00E676]' 
                              : 'bg-[#18181B] border-white/5 text-[#B5B5B5] hover:border-white/10'
                          }`}
                        >
                          <span className="block font-sans text-[10px] font-semibold">{day.name}</span>
                          <span className="block font-mono text-[9px] mt-0.5 opacity-60">{day.date.split(' ')[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time slots row */}
                  {selectedDay && (
                    <div className="animate-fade-in">
                      <span className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest mb-2 font-semibold">Select Available Slot</span>
                      <div className="grid grid-cols-2 gap-2">
                        {times.map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`border rounded-lg py-2.5 text-center font-mono text-[9px] font-semibold transition-all cursor-pointer ${
                              selectedTime === t 
                                ? 'bg-[#3B82F6]/10 border-[#3B82F6] text-[#3B82F6]' 
                                : 'bg-[#18181B] border-white/5 text-[#B5B5B5]/80 hover:border-white/10'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submit Schedule button */}
                  {selectedDay && selectedTime && (
                    <button
                      type="button"
                      onClick={handleBookSchedule}
                      className="w-full py-2.5 bg-white/10 hover:bg-white/15 text-white border border-white/15 rounded-xl font-sans text-xs font-bold tracking-wide transition-all mt-4 cursor-pointer"
                    >
                      Lock In Selected Slot ({selectedDay} • {selectedTime})
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Simulated Office Map Placeholder */}
            <div className="border border-white/6 bg-[#09090B] rounded-xl p-4 mt-6 text-left font-mono text-[9px] text-[#B5B5B5]">
              <div className="flex justify-between items-center pb-2 border-b border-white/5 mb-2">
                <span className="text-white font-bold">PHYSICAL OFFICE DESK DIRECTORY</span>
                <span className="text-[#00E676]">GLOBAL NODES</span>
              </div>
              <div className="space-y-1.5 text-[#B5B5B5]/75">
                <div>New York Node: <strong className="text-white font-sans text-[10px]">100 Wall Street, NY 10005</strong></div>
                <div>London Node: <strong className="text-white font-sans text-[10px]">1 Prime Avenue, London EC2V</strong></div>
                <div>Singapore Node: <strong className="text-white font-sans text-[10px]">1 Marina Boulevard, SG 018</strong></div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
