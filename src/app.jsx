/* Indelevel Studios — Main App */

const { useState, useEffect } = React;
const { SafeBoundary } = window;
const { Nav, Hero, Trusted, Pain, Solution } = window.IndelevelTop;
const { Benefits, Stats, Testimonials, Offer } = window.IndelevelMid;
const { Objections, Guarantee, Urgency, Faq, FinalCta, PS, Footer, WaFloat } = window.IndelevelBot;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "ctaVariant": "A",
  "secondaryVariant": "B",
  "showFloatingWa": true,
  "accentMode": "gradient",
  "density": "comfortable"
}/*EDITMODE-END*/;

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [t, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  // Apply density modifier
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--section-pad',
      t.density === 'tight' ? '88px' : t.density === 'airy' ? '160px' : '120px'
    );
    document.body.dataset.density = t.density;
  }, [t.density]);

  // Scroll listener for nav background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <SafeBoundary name="Nav"><Nav scrolled={scrolled}/></SafeBoundary>
      <SafeBoundary name="Hero"><Hero ctaVariant={t.ctaVariant} secondaryVariant={t.secondaryVariant}/></SafeBoundary>
      <SafeBoundary name="Trusted"><Trusted/></SafeBoundary>
      <SafeBoundary name="Pain"><Pain/></SafeBoundary>
      <SafeBoundary name="Solution"><Solution/></SafeBoundary>
      <SafeBoundary name="Benefits"><Benefits/></SafeBoundary>
      <SafeBoundary name="Stats"><Stats/></SafeBoundary>
      <SafeBoundary name="Testimonials"><Testimonials/></SafeBoundary>
      <SafeBoundary name="Offer"><Offer ctaVariant={t.ctaVariant}/></SafeBoundary>
      <SafeBoundary name="Objections"><Objections/></SafeBoundary>
      <SafeBoundary name="Guarantee"><Guarantee/></SafeBoundary>
      <SafeBoundary name="Urgency"><Urgency/></SafeBoundary>
      <SafeBoundary name="Faq"><Faq/></SafeBoundary>
      <SafeBoundary name="FinalCta"><FinalCta ctaVariant={t.ctaVariant}/></SafeBoundary>
      <SafeBoundary name="PS"><PS/></SafeBoundary>
      <SafeBoundary name="Footer"><Footer/></SafeBoundary>
      {t.showFloatingWa && <SafeBoundary name="WaFloat"><WaFloat/></SafeBoundary>}
      <SafeBoundary name="IndelevelTweaks"><IndelevelTweaks tweaks={t} setTweak={setTweak}/></SafeBoundary>
    </>
  );
}

/* ----- Tweaks panel ----- */
function IndelevelTweaks({ tweaks, setTweak }) {
  const { TweaksPanel, TweakSection, TweakRadio, TweakToggle } = window;
  if (!TweaksPanel) return null;
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="CTA principal"/>
      <TweakRadio
        label="Variante"
        options={[
          { value: 'A', label: 'A · 2 min' },
          { value: 'B', label: 'B · Tirar do papel' }
        ]}
        value={tweaks.ctaVariant}
        onChange={v => setTweak('ctaVariant', v)}
      />
      <TweakSection label="Densidade"/>
      <TweakRadio
        label="Espaçamento"
        options={[
          { value: 'tight', label: 'Compacto' },
          { value: 'comfortable', label: 'Padrão' },
          { value: 'airy', label: 'Espaçado' }
        ]}
        value={tweaks.density}
        onChange={v => setTweak('density', v)}
      />
      <TweakSection label="Interface"/>
      <TweakToggle
        label="WhatsApp flutuante"
        value={tweaks.showFloatingWa}
        onChange={v => setTweak('showFloatingWa', v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
