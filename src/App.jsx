import React, { useEffect, useState } from 'react';
import { STRINGS, LangContext } from './i18n.jsx';
import {
  Nav, Hero, FeatureTiles, Categories, Lineup,
  Services, Stats, Contact, LocationMap, Footer,
} from './sections.jsx';
import {
  useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle,
} from './tweaks-panel.jsx';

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

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const initialLang = (() => {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'ar' || p === 'en') return p;
    } catch (e) {}
    return tweaks.language || 'en';
  })();

  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    if (tweaks.language !== lang) setTweak('language', lang);
  }, [lang]);

  useEffect(() => {
    if (tweaks.language && tweaks.language !== lang) setLangState(tweaks.language);
  }, [tweaks.language]);

  useEffect(() => {
    const s = BLUE_SHADES[tweaks.blueShade] || BLUE_SHADES.apple;
    document.documentElement.style.setProperty('--blue', s.blue);
    document.documentElement.style.setProperty('--blue-hover', s.hover);
    document.documentElement.style.setProperty('--blue-deep', s.deep);
  }, [tweaks.blueShade]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !!tweaks.darkMode);
  }, [tweaks.darkMode]);

  useEffect(() => {
    const dir = STRINGS[lang]?.dir || 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
    document.body.classList.toggle('rtl', dir === 'rtl');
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

      {import.meta.env.DEV && (
        <TweaksPanel title="Tweaks">
          <TweakSection label="Language">
            <TweakRadio
              label="Site language"
              value={lang}
              onChange={(v) => setLangState(v)}
              options={[
                { value: 'en', label: 'English' },
                { value: 'ar', label: 'العربية' },
              ]}
            />
          </TweakSection>
          <TweakSection label="Theme">
            <TweakRadio
              label="Blue shade"
              value={tweaks.blueShade}
              onChange={(v) => setTweak('blueShade', v)}
              options={[
                { value: 'apple', label: 'Apple' },
                { value: 'corporate', label: 'Corporate' },
                { value: 'navy', label: 'Deep navy' },
                { value: 'sky', label: 'Bright sky' },
              ]}
            />
            <TweakToggle
              label="Dark mode"
              value={tweaks.darkMode}
              onChange={(v) => setTweak('darkMode', v)}
            />
          </TweakSection>
          <TweakSection label="Layout">
            <TweakRadio
              label="Hero style"
              value={tweaks.heroStyle}
              onChange={(v) => setTweak('heroStyle', v)}
              options={[
                { value: 'centered', label: 'Centered' },
                { value: 'split', label: 'Split' },
                { value: 'fullbleed', label: 'Full bleed' },
              ]}
            />
            <TweakToggle
              label="Show stats section"
              value={tweaks.showStats}
              onChange={(v) => setTweak('showStats', v)}
            />
          </TweakSection>
        </TweaksPanel>
      )}
    </LangContext.Provider>
  );
}
