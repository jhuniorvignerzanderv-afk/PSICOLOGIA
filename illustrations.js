/* ==========================================================================
   LUMENA — Ilustraciones Vectoriales SVG (Cálidas y fieles a LUMENA.jpeg)
   ========================================================================== */

window.LumenaIllustrations = (function () {
  function logo(size) {
    var s = size || 42;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M26 15C21 15 17 19 17 24C14 25 12 28 12 32C12 36 14.5 39.5 18 40.5C18.5 45 22 48.5 26.8 48.5C29 48.5 30.8 47.7 32 46.5" stroke="#52359B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M38 15C43 15 47 19 47 24C50 25 52 28 52 32C52 36 49.5 39.5 46 40.5C45.5 45 42 48.5 37.2 48.5C35 48.5 33.2 47.7 32 46.5" stroke="#52359B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M26 15C27.2 12 29.5 11 32 11C34.5 11 36.8 12 38 15" stroke="#52359B" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M19 27C21.5 27 23 28.5 23 30.5" stroke="#7C5DC7" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M45 27C42.5 27 41 28.5 41 30.5" stroke="#7C5DC7" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M32 39.5C32 39.5 24.5 34.4 24.5 28.8C24.5 26.2 26.5 24.2 29 24.2C30.6 24.2 31.5 25 32 26C32.5 25 33.4 24.2 35 24.2C37.5 24.2 39.5 26.2 39.5 28.8C39.5 34.4 32 39.5 32 39.5Z" fill="#DFD2FC" stroke="#52359B" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M32 46.5V52" stroke="#52359B" stroke-width="3.2" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function heroHugHeart() {
    return (
      '<svg viewBox="0 0 320 290" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración cálida de autocuidado emocional">' +
      '<defs>' +
      '<linearGradient id="blobGrad" x1="30" y1="20" x2="290" y2="270" gradientUnits="userSpaceOnUse">' +
      '<stop stop-color="#E7DCFD"/>' +
      '<stop offset="1" stop-color="#F6F1FF"/>' +
      '</linearGradient>' +
      '<linearGradient id="heartGrad" x1="130" y1="145" x2="225" y2="245" gradientUnits="userSpaceOnUse">' +
      '<stop stop-color="#A688EE"/>' +
      '<stop offset="1" stop-color="#7F60CE"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<path d="M44 150C38 92 86 38 158 32C232 26 286 78 286 144C286 212 240 264 164 264C92 264 50 212 44 150Z" fill="url(#blobGrad)"/>' +
      '<!-- Corazones flotantes suaves -->' +
      '<path d="M62 84C62 84 53 77 53 71C53 68 55.4 65.8 58 65.8C59.8 65.8 61.2 66.8 62 68C62.8 66.8 64.2 65.8 66 65.8C68.6 65.8 71 68 71 71C71 77 62 84 62 84Z" fill="#B59DF2"/>' +
      '<path d="M254 96C254 96 244 88.5 244 81.5C244 77.8 246.8 75 250 75C251.9 75 253.2 76 254 77.4C254.8 76 256.1 75 258 75C261.2 75 264 77.8 264 81.5C264 88.5 254 96 254 96Z" stroke="#6F4FC2" stroke-width="2.4" fill="#EFE8FE"/>' +
      '<circle cx="240" cy="54" r="5" fill="#C9B6F8"/>' +
      '<circle cx="72" cy="198" r="6" fill="#CBEFDF"/>' +
      '<!-- Cabello -->' +
      '<path d="M108 112C108 76 135 56 164 56C196 56 218 80 218 116C218 152 212 178 202 192H114C108 174 106 144 108 112Z" fill="#4A2E2B"/>' +
      '<!-- Suéter lavanda -->' +
      '<path d="M88 260C92 204 118 174 162 174C204 174 228 202 234 260H88Z" fill="#C5B2F6"/>' +
      '<path d="M106 260C108 220 128 192 162 192C194 192 212 220 216 260" fill="#B59DF1" opacity="0.5"/>' +
      '<!-- Cuello y rostro cálido -->' +
      '<rect x="148" y="150" width="26" height="32" rx="13" fill="#F2B89B"/>' +
      '<ellipse cx="162" cy="122" rx="35" ry="40" fill="#F9CBB2"/>' +
      '<!-- Flequillo suave -->' +
      '<path d="M126 112C132 88 155 76 178 82C192 86 200 100 198 114C186 102 172 97 156 100C144 102 134 107 126 112Z" fill="#4A2E2B"/>' +
      '<!-- Ojos cerrados en calma y sonrisa -->' +
      '<path d="M142 122C145 125.5 151 125.5 154 122" stroke="#4A2E2B" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M170 122C173 125.5 179 125.5 182 122" stroke="#4A2E2B" stroke-width="2.5" stroke-linecap="round"/>' +
      '<ellipse cx="141" cy="132" rx="6" ry="3.5" fill="#F49D8E" opacity="0.55"/>' +
      '<ellipse cx="183" cy="132" rx="6" ry="3.5" fill="#F49D8E" opacity="0.55"/>' +
      '<path d="M154 139C158 143 166 143 170 139" stroke="#8F4C42" stroke-width="2.5" stroke-linecap="round"/>' +
      '<!-- Corazón grande abrazado -->' +
      '<path d="M174 252C174 252 124 221 124 185C124 166 138 153 155 153C165 153 171 158 175 165C179 158 185 153 195 153C212 153 226 166 226 185C226 221 174 252 174 252Z" fill="url(#heartGrad)"/>' +
      '<!-- Manos abrazando -->' +
      '<path d="M98 228C112 208 130 202 145 208C152 211 153 222 144 228C133 235 114 242 100 245" fill="#F9CBB2" stroke="#E5A88B" stroke-width="1.5"/>' +
      '<path d="M225 228C212 209 196 204 184 210C178 213 177 223 185 229C195 236 211 242 223 244" fill="#F9CBB2" stroke="#E5A88B" stroke-width="1.5"/>' +
      '</svg>'
    );
  }

  function meditationCalm() {
    return (
      '<svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración de calma y bienestar">' +
      '<circle cx="110" cy="92" r="72" fill="#E7DCFD"/>' +
      '<circle cx="110" cy="92" r="52" fill="#F3EDFF"/>' +
      '<path d="M62 146C62 132 82 124 110 124C138 124 158 132 158 146C158 155 138 160 110 160C82 160 62 155 62 146Z" fill="#7D61CE"/>' +
      '<path d="M84 128C88 102 96 92 110 92C124 92 132 102 136 128H84Z" fill="#5E40B2"/>' +
      '<path d="M84 56C84 38 96 28 110 28C124 28 136 38 136 56C136 74 132 88 125 94H95C88 88 84 74 84 56Z" fill="#4A2E2B"/>' +
      '<ellipse cx="110" cy="60" rx="19" ry="22" fill="#F9CBB2"/>' +
      '<path d="M100 60C102 62 105 62 107 60" stroke="#4A2E2B" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M113 60C115 62 118 62 120 60" stroke="#4A2E2B" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M106 70C108.5 72.5 111.5 72.5 114 70" stroke="#8F4C42" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="48" cy="60" r="5" fill="#9EDAC0"/>' +
      '<circle cx="170" cy="54" r="4" fill="#B59DF2"/>' +
      '</svg>'
    );
  }

  function avatar(key) {
    var palettes = {
      valeria: { bg: "#EDE6FC", hair: "#4A2E2B", skin: "#F9CBB2", shirt: "#8E72DB", style: "long" },
      garcia: { bg: "#E7DCFC", hair: "#3B2825", skin: "#F7C5AA", shirt: "#52359B", style: "bob" },
      lopez: { bg: "#E2F5EC", hair: "#5B3B2E", skin: "#F3BA9A", shirt: "#2F8861", style: "long" },
      torres: { bg: "#FFF0E6", hair: "#2B1F23", skin: "#FAD0B9", shirt: "#6D51B8", style: "bun" },
      paredes: { bg: "#EAF4FF", hair: "#31292C", skin: "#EEC0A4", shirt: "#4A3A8C", style: "short" }
    };
    var p = palettes[key] || palettes.valeria;
    var hairBack =
      p.style === "short"
        ? '<path d="M22 31C22 18 30 13 40 13C50 13 58 18 58 31C55 24 48 21 40 21C32 21 25 24 22 31Z" fill="' + p.hair + '"/>'
        : p.style === "bun"
        ? '<circle cx="40" cy="14" r="9" fill="' + p.hair + '"/><path d="M21 36C21 20 29 14 40 14C51 14 59 20 59 36V48H21V36Z" fill="' + p.hair + '"/>'
        : '<path d="M19 36C19 19 28 13 40 13C52 13 61 19 61 36V56H19V36Z" fill="' + p.hair + '"/>';

    return (
      '<svg viewBox="0 0 80 80" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="80" height="80" rx="40" fill="' + p.bg + '"/>' +
      hairBack +
      '<path d="M14 78C17 61 27 54 40 54C53 54 63 61 66 78H14Z" fill="' + p.shirt + '"/>' +
      '<rect x="34" y="45" width="12" height="12" rx="6" fill="' + p.skin + '"/>' +
      '<ellipse cx="40" cy="35" rx="14" ry="16" fill="' + p.skin + '"/>' +
      '<path d="M26 30C29 21 36 18 45 20C50 21 53 25 54 30C49 26 44 25 38 26C33 26 29 28 26 30Z" fill="' + p.hair + '"/>' +
      '<circle cx="34.5" cy="35" r="1.7" fill="#3B2825"/>' +
      '<circle cx="45.5" cy="35" r="1.7" fill="#3B2825"/>' +
      '<path d="M35.5 41.5C37.8 43.8 42.2 43.8 44.5 41.5" stroke="#8C4B41" stroke-width="1.9" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  return {
    logo: logo,
    heroHugHeart: heroHugHeart,
    meditationCalm: meditationCalm,
    avatar: avatar
  };
})();
