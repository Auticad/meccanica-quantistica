/** Foto con licenza libera su Wikimedia Commons. L'app le carica da lì: autore e licenza vanno sempre mostrati. */
export interface Photo { file: string; author: string; license: string; licenseUrl?: string; alt: string; size: [number, number] }
const by = (path: string) => `https://creativecommons.org/licenses/${path}/`
export const PHOTOS = {
  elioneon: { file: 'Laser DSC09088.JPG', author: 'David Monniaux', license: 'CC BY-SA 3.0', licenseUrl: by('by-sa/3.0'), alt: 'Tubo di vetro acceso di arancione tra due specchi su un banco ottico; un punto rosso sul foglio in fondo', size: [960, 947] },
  rubino: { file: 'Artificial ruby hemisphere under a monochromatic light.jpg', author: 'D.328', license: 'CC BY-SA 3.0', licenseUrl: by('by-sa/3.0'), alt: 'Due piccoli rubini illuminati di verde che brillano di rosso', size: [960, 638] },
  fuoco: { file: 'Additive colour mixing of focused light.jpg', author: 'Anatolii Kashchuk', license: 'CC BY 4.0', licenseUrl: by('by/4.0'), alt: 'Tre fasci laser, rosso, verde e blu, che si stringono nello stesso punto e poi si riaprono', size: [960, 640] },
  granuli: { file: 'Laser speckle green.jpg', author: 'Simon A. Eugster', license: 'CC BY-SA 3.0', licenseUrl: by('by-sa/3.0'), alt: 'Un foglio illuminato da un puntatore verde, coperto di granuli chiari e scuri', size: [960, 754] },
  diodo: { file: 'Laser diode chip.jpg', author: 'NASA', license: 'pubblico dominio', alt: 'Un minuscolo chip appoggiato accanto alla cruna di un ago', size: [960, 679] },
  nif: { file: 'Preamplifier at the National Ignition Facility.jpg', author: 'Damien Jemison, Lawrence Livermore National Laboratory', license: 'CC BY-SA 3.0', licenseUrl: by('by-sa/3.0'), alt: 'Lunghi tubi metallici in una sala illuminata di blu', size: [960, 640] },
  ligo: { file: 'LIGO Hanford aerial 05.jpg', author: 'LIGO Laboratory', license: 'pubblico dominio', alt: 'Due bracci rettilinei ad angolo retto in una pianura desertica', size: [960, 640] },
  stella: { file: 'Laser Towards Milky Ways Centre.jpg', author: 'ESO/Yuri Beletsky', license: 'CC BY 4.0', licenseUrl: by('by/4.0'), alt: 'Un raggio giallo parte da un telescopio verso il centro della Via Lattea', size: [960, 871] },
  luna: { file: 'ALSEP AS14-67-9386.jpg', author: 'NASA', license: 'pubblico dominio', alt: 'Un pannello con cento piccoli riflettori sul suolo lunare', size: [960, 960] },
  ombra: { file: 'Black hole - Messier 87 crop max res.jpg', author: 'Event Horizon Telescope', license: 'CC BY 4.0', licenseUrl: by('by/4.0'), alt: 'Anello arancione sfocato, più luminoso in basso, con il centro scuro', size: [960, 960] },
  sagittarius: { file: 'Sag A*.jpg', author: 'EHT Collaboration', license: 'CC BY 4.0', licenseUrl: by('by/4.0'), alt: 'Anello arancione con tre zone più luminose attorno a un centro scuro', size: [960, 960] },
  getto: { file: 'M87 jet.jpg', author: 'NASA and The Hubble Heritage Team (STScI/AURA)', license: 'pubblico dominio', alt: 'Un getto azzurro sottile esce dal nucleo giallo di una galassia', size: [960, 1002] },
  centauro: { file: 'ESO Centaurus A LABOCA.jpg', author: 'ESO/WFI; MPIfR/ESO/APEX/A. Weiss et al.; NASA/CXC/CfA/R. Kraft et al.', license: 'CC BY 4.0', licenseUrl: by('by/4.0'), alt: 'Una galassia attraversata da una fascia di polvere, con due getti che escono in direzioni opposte', size: [960, 1011] },
  granchio: { file: 'Crab Nebula.jpg', author: 'NASA, ESA, J. Hester and A. Loll (Arizona State University)', license: 'pubblico dominio', alt: 'Nube ovale di filamenti arancioni e verdi con una luce azzurra all’interno', size: [960, 960] },
  targa: { file: 'SternGerlach2.jpg', author: 'Peng', license: 'CC BY-SA 3.0', licenseUrl: by('by-sa/3.0'), alt: 'Targa di metallo con i ritratti di Stern e Gerlach e lo schema dell’apparato', size: [489, 380] },
  cervello: { file: 'MRI brain sagittal section.jpg', author: 'everyone’s idle', license: 'CC BY-SA 2.0', licenseUrl: by('by-sa/2.0'), alt: 'Sezione verticale di una testa umana in toni di grigio: si distinguono corteccia, cervelletto e midollo', size: [645, 702] },
  ossigeno: { file: 'Paramagnetism of liquid oxygen.jpeg', author: 'Pieter Kuiper', license: 'pubblico dominio', alt: 'Un filo di liquido deviato vicino a due magneti', size: [461, 325] },
} as const satisfies Record<string, Photo>
export type PhotoKey = keyof typeof PHOTOS
