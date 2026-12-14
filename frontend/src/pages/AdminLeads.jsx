import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import Seo from "../components/Seo";

const API = `${import.meta.env.VITE_BACKEND_URL}/api`;

function fmt(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return isNaN(d) ? iso : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function AdminLeads() {
  const [token, setToken] = useState(sessionStorage.getItem("admin_token") || "");
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [enquiries, setEnquiries] = useState([]);
  const [bookings, setBookings] = useState([]);

  const load = async (t) => {
    setLoading(true);
    try {
      const headers = { "X-Admin-Token": t };
      const [enq, bk] = await Promise.all([
        axios.get(`${API}/enquiries?limit=200`, { headers }),
        axios.get(`${API}/calendly-events?limit=200`, { headers }),
      ]);
      setEnquiries(enq.data);
      setBookings(bk.data.filter((b) => b.event === "invitee.created"));
      sessionStorage.setItem("admin_token", t);
      setAuthed(true);
    } catch {
      sessionStorage.removeItem("admin_token");
      setAuthed(false);
      toast.error("Wrong password, or the leads password is not set on the server yet.");
    } finally {
      setLoading(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (token.trim()) load(token.trim());
  };

  return (
    <div className="min-h-screen bg-[#F5F8FF] py-16 px-5" data-testid="admin-leads-page">
      <Seo title="Leads — SL Launchers" description="Private leads view" noindex />
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-3xl font-bold text-[#0B1739]">Leads</h1>
        <p className="text-sm text-slate-500 mt-1 mb-8">Private. Not linked anywhere public.</p>

        {!authed ? (
          <form onSubmit={submit} className="max-w-sm rounded-2xl bg-white border border-slate-200 p-6 space-y-4" data-testid="admin-login-form">
            <label htmlFor="admin-token" className="block text-sm font-medium text-[#0B1739]">Password</label>
            <Input
              id="admin-token"
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Leads password"
              data-testid="admin-token-input"
            />
            <Button type="submit" disabled={loading} className="w-full h-11 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-semibold" data-testid="admin-login-button">
              {loading ? "Checking…" : "View leads"}
            </Button>
          </form>
        ) : (
          <div className="space-y-10">
            <section data-testid="admin-enquiries">
              <h2 className="font-heading text-xl font-bold text-[#0B1739] mb-3">Enquiries ({enquiries.length})</h2>
              <div className="space-y-3">
                {enquiries.length === 0 && <p className="text-sm text-slate-500">No enquiries yet.</p>}
                {enquiries.map((q) => (
                  <div key={q.id} className="rounded-xl bg-white border border-slate-200 p-4" data-testid={`enquiry-row-${q.id}`}>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-semibold text-[#0B1739]">{q.name}</span>
                      <a className="text-sm text-blue-600" href={`mailto:${q.email}`}>{q.email}</a>
                      {q.phone && <a className="text-sm text-slate-600" href={`tel:${q.phone}`}>{q.phone}</a>}
                      {q.company && <span className="text-sm text-slate-500">{q.company}</span>}
                      {q.scoring?.lead_tier && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#0B1739] text-white">{q.scoring.lead_tier}</span>
                      )}
                      <span className="ml-auto text-xs text-slate-400">{fmt(q.created_at)}</span>
                    </div>
                    {q.service && <p className="text-xs text-slate-500 mt-1">Service: {q.service}</p>}
                    <p className="text-sm text-slate-700 mt-2 whitespace-pre-wrap">{q.message}</p>
                  </div>
                ))}
              </div>
            </section>

            <section data-testid="admin-bookings">
              <h2 className="font-heading text-xl font-bold text-[#0B1739] mb-3">Bookings ({bookings.length})</h2>
              <div className="space-y-3">
                {bookings.length === 0 && <p className="text-sm text-slate-500">No confirmed bookings yet.</p>}
                {bookings.map((b) => (
                  <div key={b.id} className="rounded-xl bg-white border border-slate-200 p-4" data-testid={`booking-row-${b.id}`}>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-semibold text-[#0B1739]">{b.invitee_name || "—"}</span>
                      {b.invitee_email && <a className="text-sm text-blue-600" href={`mailto:${b.invitee_email}`}>{b.invitee_email}</a>}
                      <span className="ml-auto text-xs text-slate-400">{fmt(b.event_start)}</span>
                    </div>
                    {b.meeting_url && <p className="text-sm text-slate-600 mt-1 break-all">{b.meeting_url}</p>}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
