/* App entry — wires sections + Tweaks panel + language */

const { useEffect, useState } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "blueShade": "apple",
  "darkMode": false,
  "heroStyle": "centered",
  "showStats": true,
  "language": "en"
}/*EDITMODE-END*/;

const BLUE_SHADES = {
  apple:     { name: "Apple",      blue: "#0071E3", hover: "#0077ED", deep: "#001F4D" },
  corporate: { name: "Corporate",  blue: "#0A66C2", hover: "#1474D4", deep: "#062B5C" },
  navy:      { name: "Deep navy",  blue: "#0B2A5B", hover: "#143775", deep: "#06183A" },
  sky:       { name: "Bright sky", blue: "#1E88E5", hover: "#3098F0", deep: "#0D3D6E" },
};

function App() {
  const t = (window.useTweaks || ((d) => [d, () => {}]))(TWEAK_DEFAULTS);
  const tweaks = t[0];
  const setTweak = t[1];

  // Read ?lang= URL param on first load so the mobile preview can show EN + AR side-by-side
  const initialLang = (() => {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'ar' || p === 'en') return p;
    } catch (e) {}
    return tweaks.language || "en";
  })();

  // Local language state mirrors the tweak so the nav toggle and the panel stay in sync.
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    // Keep tweak persistence in sync if nav toggles language
    if (tweaks.language !== lang) setTweak('language', lang);
  }, [lang]);

  useEffect(() => {
    // If tweak panel changes language, push to state
    if (tweaks.language && tweaks.language !== lang) setLangState(tweaks.language);
  }, [tweaks.language]);

  // Apply blue shade via CSS vars
  useEffect(() => {
    const s = BLUE_SHADES[tweaks.blueShade] || BLUE_SHADES.apple;
    document.documentElement.style.setProperty('--blue', s.blue);
    document.documentElement.style.setProperty('--blue-hover', s.hover);
    document.documentElement.style.setProperty('--blue-deep', s.deep);
  }, [tweaks.blueShade]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !!tweaks.darkMode);
  }, [tweaks.darkMode]);

  // Apply language: set dir + lang on <html>, swap body class for fonts
  useEffect(() => {
    const dir = STRINGS[lang]?.dir || "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
    document.body.classList.toggle("rtl", dir === "rtl");
  }, [lang]);

  const toggleDark = () => setTweak('darkMode', !tweaks.darkMode);

  const strings = STRINGS[lang] || STRINGS.en;

  return (
    <LangContext.Provider value={{ lang, t: strings, setLang: setLangState }}>
      <Nav dark={tweaks.darkMode} onToggleDark={toggleDark} />
      <Hero variant={tweaks.heroStyle} />
      <FeatureTiles />
      <Categories />
      <Lineup />
      <Services />
      {tweaks.showStats && <Stats />}
      <Contact />
      <LocationMap />
      <Footer />

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection label="Language">
            <window.TweakRadio
              label="Site language"
              value={lang}
              onChange={v => setLangState(v)}
              options={[
                { value: 'en', label: 'English' },
                { value: 'ar', label: 'العربية' },
              ]}
            />
          </window.TweakSection>
          <window.TweakSection label="Theme">
            <window.TweakRadio
              label="Blue shade"
              value={tweaks.blueShade}
              onChange={v => setTweak('blueShade', v)}
              options={[
                { value: 'apple', label: 'Apple' },
                { value: 'corporate', label: 'Corporate' },
                { value: 'navy', label: 'Deep navy' },
                { value: 'sky', label: 'Bright sky' },
              ]}
            />
            <window.TweakToggle
              label="Dark mode"
              value={tweaks.darkMode}
              onChange={v => setTweak('darkMode', v)}
            />
          </window.TweakSection>
          <window.TweakSection label="Layout">
            <window.TweakRadio
              label="Hero style"
              value={tweaks.heroStyle}
              onChange={v => setTweak('heroStyle', v)}
              options={[
                { value: 'centered', label: 'Centered' },
                { value: 'split', label: 'Split' },
                { value: 'fullbleed', label: 'Full bleed' },
              ]}
            />
            <window.TweakToggle
              label="Show stats section"
              value={tweaks.showStats}
              onChange={v => setTweak('showStats', v)}
            />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </LangContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
