import { useEffect, useState } from 'react';

export function WhatsAppFloat() {
  return (
    <a href="https://wa.me/919427082805?text=Hello%20Tulsi%20Home%20Kitchen%2C%20I%20want%20to%20order" target="_blank" rel="noreferrer"
      className="fixed bottom-24 right-4 z-40 flex h-12 px-5 items-center justify-center rounded-full bg-[#25D366] text-base font-black text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] md:bottom-6"
      aria-label="Chat on WhatsApp">WhatsApp</a>
  );
}

export function DeliveryChecker() {
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  const check = () => {
    if (!/^[1-8][0-9]{5}$/.test(pin)) { setMsg('Please enter a valid Indian pincode.'); return; }
    setMsg('Checking...');
    fetch('https://api.postalpincode.in/pincode/' + pin)
      .then((r) => r.json())
      .then((d) => {
        if (!d || d[0]?.Status !== 'Success') { setMsg('Please enter a valid Indian pincode.'); return; }
        const area = d[0].PostOffice?.[0]?.Name || '';
        setMsg(['387001', '387002'].includes(pin)
          ? 'Free delivery to ' + pin + (area ? ' (' + area + ')' : '')
          : 'Delivery available to ' + pin + (area ? ' (' + area + ')' : '') + ' with +₹70 charge');
      })
      .catch(() => setMsg('Could not check. Please try again.'));
  };
  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <div className="rounded-[2rem] border border-forest/15 bg-white p-6 text-center shadow-sm">
        <h3 className="text-base font-black text-white font-black text-forest">Check Delivery in Your Area</h3>
        <p className="mt-1 text-sm text-forest/70">Enter your pincode to see delivery charge</p>
        <div className="mx-auto mt-4 flex max-w-sm gap-2">
          <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" placeholder="387001"
            className="w-full rounded-full border border-forest/20 px-4 py-3 text-center font-bold outline-none focus:border-forest" />
          <button onClick={check} className="whitespace-nowrap rounded-full bg-forest px-6 py-3 font-black text-white">Check</button>
        </div>
        {msg && <p className="mt-3 text-sm font-bold text-forest">{msg}</p>}
      </div>
    </section>
  );
}

export function InstallApp() {
  const [prompt, setPrompt] = useState<any>(null);
  useEffect(() => {
    const h = (e: any) => { e.preventDefault(); setPrompt(e); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);
  if (!prompt) return null;
  return (
    <button onClick={() => { prompt.prompt(); setPrompt(null); }}
      className="fixed bottom-24 left-4 z-40 rounded-full bg-black px-4 py-2.5 text-sm font-black text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] md:bottom-6">
      Install App
    </button>
  );
}
