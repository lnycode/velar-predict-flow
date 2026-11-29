import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { haptics } from "@/lib/haptics";
import { scheduleAttackCheckIns, cancelAttackCheckIns } from "@/lib/attackReminders";

const ACTIVE_KEY = "velar.activeAttack";
type Active = { id: string; start: string; severity: number; medication: string | null };

const SEVERITIES = [{ label: "Mild", v: 3 }, { label: "Moderate", v: 6 }, { label: "Severe", v: 9 }];
const DIM = "text-[#8a6a3a]"; // low-luminance amber, avoids bright whites/blues
const BTN = "w-full rounded-2xl border border-[#3a2c18] bg-[#0b0805] py-6 text-lg font-medium text-[#b08850] active:bg-[#1a120a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6b5230]";

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function SosPage() {
  const { user, loading } = useAuth() as any;
  const navigate = useNavigate();
  const [active, setActive] = useState<Active | null>(() => {
    try { return JSON.parse(localStorage.getItem(ACTIVE_KEY) || "null"); } catch { return null; }
  });
  const [now, setNow] = useState(Date.now());
  const [phase, setPhase] = useState<"start" | "active" | "recovery">(active ? "active" : "start");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [effect, setEffect] = useState<number | null>(null);

  useEffect(() => { if (!loading && !user) navigate("/auth", { replace: true }); }, [user, loading, navigate]);
  useEffect(() => {
    if (phase !== "active") return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const persist = (a: Active | null) => {
    setActive(a);
    if (a) localStorage.setItem(ACTIVE_KEY, JSON.stringify(a)); else localStorage.removeItem(ACTIVE_KEY);
  };

  const start = async (severity: number) => {
    if (!user || busy) return;
    setBusy(true); setError(null);
    const startAt = new Date();
    const { data, error } = await supabase.from("migraine_entries").insert({
      user_id: user.id, created_at: startAt.toISOString(), severity, intensity: severity,
      note: "Logged in attack mode", location: null, weather_type: null,
    }).select("id").single();
    setBusy(false);
    if (error || !data) { setError("Could not save. Check your connection and try again."); return; }
    haptics.heavy();
    persist({ id: data.id, start: startAt.toISOString(), severity, medication: null });
    scheduleAttackCheckIns(startAt);
    setPhase("active");
  };

  const logMedication = async (med: string) => {
    if (!active) return;
    const { error } = await supabase.from("migraine_entries").update({ medication_taken: med }).eq("id", active.id).eq("user_id", user.id);
    if (!error) { haptics.light(); persist({ ...active, medication: med }); }
  };

  const finish = async () => {
    if (!active) return;
    setBusy(true);
    const minutes = Math.round((Date.now() - new Date(active.start).getTime()) / 60000);
    const { error } = await supabase.from("migraine_entries").update({
      duration: minutes, effectiveness: effect, note: note.trim() || "Logged in attack mode",
    }).eq("id", active.id).eq("user_id", user.id);
    setBusy(false);
    if (error) { setError("Could not save. Try again."); return; }
    cancelAttackCheckIns();
    haptics.success();
    persist(null);
    navigate("/diary");
  };

  return (
    <div className="min-h-dvh bg-black px-6 py-10 flex flex-col">
      <Helmet>
        <title>Attack Mode — Velar</title>
        <meta name="description" content="Low-light attack mode for logging a migraine episode with minimal screen brightness." />
        <meta name="theme-color" content="#000000" />
      </Helmet>
      <div className="flex justify-between items-center mb-10">
        <span className={`${DIM} text-sm tracking-widest uppercase`}>Attack mode</span>
        <button onClick={() => navigate("/")} className={`${DIM} text-sm underline-offset-4 hover:underline`}>Close</button>
      </div>

      {error && <p role="alert" className="mb-6 text-[#a05a3a] text-sm">{error}</p>}

      {phase === "start" && (
        <div className="flex-1 flex flex-col justify-center gap-4 max-w-md w-full mx-auto">
          <h1 className="text-[#b08850] text-2xl font-medium mb-2">How strong is the pain?</h1>
          {SEVERITIES.map(s => (
            <button key={s.v} disabled={busy} className={BTN} onClick={() => start(s.v)}>{s.label}</button>
          ))}
          <p className={`${DIM} text-xs mt-4`}>The start time is saved immediately. You can add details later.</p>
        </div>
      )}

      {phase === "active" && active && (
        <div className="flex-1 flex flex-col justify-center gap-6 max-w-md w-full mx-auto">
          <div className="text-center">
            <p className={`${DIM} text-sm mb-2`}>Duration</p>
            <p className="text-[#b08850] text-5xl font-light tabular-nums" aria-live="off">{fmt(now - new Date(active.start).getTime())}</p>
          </div>
          <div>
            <p className={`${DIM} text-sm mb-3`}>Medication taken {active.medication ? `— ${active.medication}` : ""}</p>
            <div className="grid grid-cols-2 gap-3">
              {["Triptan", "NSAID", "Paracetamol", "Other"].map(m => (
                <button key={m} className={`${BTN} py-4 text-base ${active.medication === m ? "border-[#6b5230]" : ""}`} onClick={() => logMedication(m)}>{m}</button>
              ))}
            </div>
          </div>
          <button className={BTN} onClick={() => setPhase("recovery")}>Attack has ended</button>
        </div>
      )}

      {phase === "recovery" && active && (
        <div className="flex-1 flex flex-col justify-center gap-5 max-w-md w-full mx-auto">
          <h1 className="text-[#b08850] text-2xl font-medium">Recovery check-in</h1>
          {active.medication && (
            <div>
              <p className={`${DIM} text-sm mb-3`}>How well did the medication help?</p>
              <div className="grid grid-cols-3 gap-3">
                {[{ l: "Not at all", v: 1 }, { l: "Partly", v: 5 }, { l: "Fully", v: 10 }].map(o => (
                  <button key={o.v} className={`${BTN} py-4 text-sm ${effect === o.v ? "border-[#6b5230]" : ""}`} onClick={() => setEffect(o.v)}>{o.l}</button>
                ))}
              </div>
            </div>
          )}
          <label className={`${DIM} text-sm`} htmlFor="sos-note">Notes (optional)</label>
          <textarea id="sos-note" value={note} onChange={e => setNote(e.target.value.slice(0, 1000))} rows={3}
            className="rounded-xl bg-[#0b0805] border border-[#3a2c18] text-[#b08850] p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6b5230]" />
          <button disabled={busy} className={BTN} onClick={finish}>Save episode</button>
          <button className={`${DIM} text-sm`} onClick={() => setPhase("active")}>Back</button>
        </div>
      )}
    </div>
  );
}
