// Website framing coordinates refer to the original aspect ratio at 480 units wide.
// The paths hide the hospital backdrop only in the page. PNG sources with alpha need no path.
const portraits = {
  boyke: [737, '50 34 432 301',
    'M64 350 L102 280 Q104 230 120 227 L198 209 L216 195 L224 172 L221 160 L217 160 L210 136 Q206 119 216 123 L217 111 C217 35 316 35 317 111 L317 124 Q332 116 316 150 L315 162 L302 185 L305 210 L367 243 Q377 250 377 273 L388 350 Z'],
  sandy: [720, '22 19 469 327',
    'M69 358 L96 265 Q100 253 123 246 L191 216 L208 194 L204 168 L199 167 Q189 126 204 135 L200 89 C194 28 316 23 312 91 L308 137 Q322 128 310 169 L305 172 L288 210 L296 221 L347 241 Q366 249 370 282 L382 358 Z'],
  friens: [720, '8 42 430 300',
    'M62 360 L67 344 Q68 333 73 328 L85 301 Q85 295 91 293 L100 276 Q103 239 119 238 Q136 236 175 217 L185 200 L187 199 L182 176 Q175 180 173 161 Q168 144 176 142 L172 119 C170 97 183 84 196 76 Q235 46 266 81 Q285 98 276 132 L277 135 L274 147 Q280 148 273 167 L274 179 L269 181 Q266 192 259 197 L257 212 L273 232 L273 237 L310 254 Q331 263 332 294 L338 322 L350 360 Z'],
  dasaad: [812, '-87 -31 648 452'],
  kiki: [720, '21 45 405 283',
    'M63 340 L72 325 L91 275 Q96 245 103 243 L154 226 L178 214 L188 198 L188 188 L182 168 Q178 172 175 162 Q164 145 171 136 L174 135 C161 78 197 60 231 65 Q254 68 257 88 Q270 92 266 130 Q277 130 269 151 L267 165 L264 166 Q261 179 253 192 L254 199 L264 222 L328 252 Q334 256 339 277 L363 340 Z'],
  vera: [720, '16 59 426 297',
    'M78 365 L87 336 L102 300 Q109 267 125 266 C151 259 144 204 163 142 C177 88 209 73 235 84 C280 78 292 160 298 211 Q303 254 312 265 Q334 265 337 289 L353 365 Z'],
  fani: [720, '14 38 421 294',
    'M77 339 L93 270 Q96 253 102 253 L123 243 Q142 230 159 226 L177 204 L178 198 Q165 201 172 179 Q161 152 165 111 C168 72 209 55 228 60 Q268 63 277 123 Q289 157 288 201 L288 233 L315 248 Q332 260 337 301 L350 339 Z'],
  arie: [544, '-19 29 491 343',
    'M105 385 L111 302 Q112 274 130 268 L189 236 L193 218 L195 216 L182 195 L179 195 L174 180 Q161 168 165 154 L170 153 Q155 67 192 56 Q232 43 255 68 Q286 70 288 109 L292 135 Q305 135 301 153 Q294 179 284 184 L280 184 L279 197 L288 204 L304 224 Q373 246 391 265 Q408 284 415 385 Z'],
  ingrid: [853, '-69 53 669 467'],
  mutalib: [480, '12 23 451 315',
    'M112 345 L135 304 L132 251 Q131 223 153 214 L190 200 L204 195 Q194 184 191 159 L187 153 L186 134 Q175 120 181 113 L186 115 C191 23 286 23 293 116 L294 120 Q306 110 294 141 L288 160 L284 163 L281 180 L302 199 Q324 200 386 230 L424 345 Z'],
  ryan: [878, '-66 -33 614 429']
};

function portrait(key, name, maskId = 'outline-'+key) {
  const [height, viewBox, path] = portraits[key];
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','portrait');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',name);
  svg.setAttribute('viewBox',viewBox);
  svg.setAttribute('preserveAspectRatio','xMidYMin slice');
  const part = (tag, attributes) => {
    const item = document.createElementNS(svg.namespaceURI, tag);
    for (const [attribute,value] of Object.entries(attributes)) item.setAttribute(attribute,value);
    return item;
  };
  const photo = part('image',{href:'assets/doctors/'+key+'.webp',width:480,height});
  if (path) {
    const mask = part('clipPath',{id:maskId});
    mask.append(part('path',{d:path}));
    svg.append(mask);
    photo.setAttribute('clip-path','url(#'+maskId+')');
  }
  svg.append(photo);
  return svg;
}
