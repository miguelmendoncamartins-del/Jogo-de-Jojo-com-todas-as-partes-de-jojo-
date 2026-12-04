const ROLE_DIRECTORIES = Object.freeze({
  protagonist: 'Protagonista',
  finalBoss: 'Chefe-Final',
  antagonist: 'Boss-Secundário',
  ally: 'Aliados-do-Protagonista',
  secretBoss: 'Chefe-Secreto',
});

// Keep this catalog usable from both Vite and a plain static HTTP server.
// import.meta.glob is Vite-only and makes the whole game module fail elsewhere.
const ANIMATION_FOLDERS = Object.freeze({
  'Boss-Secundário': ['Aisho Dainenjiyama', 'Akira', 'Anjuro', 'Blackmore', 'BrufordAnime1', "D'arby", 'Devo-Jojo', 'Diego', 'Dragoa', 'EsidisiRender', 'Foo_Fighers', 'Formaggio', 'Ghiaccio', 'Gweens', 'Illuso', 'Jack_Jojo', 'Johngalli A', 'Keicho', 'N_Doul', 'Polpo', 'Poor_Tom', 'Prosciutto_Pesci', 'Rikiel-Jojo', 'Ringo', 'Rohan', 'Santana', 'Shigechi', 'Sportsmaxx', 'Tamaki Damo', 'Tarkus', 'Terence_Anime', 'Vanilla_Ice', 'Wamuu', 'Yotsuyu_Yagiyama', 'Yukako_Fullbody', 'versus'],
  'Chefe-Final': ['Diavolo', 'Dio_1', 'Dio_3', 'FunnyValentine', 'Kira_1', 'Kira_2', 'Pucci', 'WonderOfYou'],
  'Chefe-Secreto': ['DioOverHeaven'],
  Protagonista: ['Gappy', 'Giorno', 'Jodio', 'Jolyne', 'Jonathan', 'JonnyJoestar', 'Joseph', 'Josuke', 'JotaroAnime3'],
});

const ANIMATION_FOLDER_ALIASES = Object.freeze({ johnnyanimepng: 'JonnyJoestar' });

function animationFolder(directory, name) {
  const names = ANIMATION_FOLDERS[directory] || [];
  return names.find((folder) => normalize(folder) === normalize(name))
    || ANIMATION_FOLDER_ALIASES[normalize(name)]
    || null;
}

const fileUrls = [
  './Jojo-Sprite/Aliados-do-Protagonista/Avdol.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Bucciarati.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Gyro_anime.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Kakyoin.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Old_Joseph.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Paco.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Polnareff.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Trish.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Usagi.jpeg',
  './Jojo-Sprite/Aliados-do-Protagonista/Wii A Zeppiin.jpeg',
  './Jojo-Sprite/Boss-Secundário/Aisho Dainenjiyama.jpeg',
  './Jojo-Sprite/Boss-Secundário/Akira.jpeg',
  './Jojo-Sprite/Boss-Secundário/Anjuro.jpeg',
  './Jojo-Sprite/Boss-Secundário/Blackmore.jpeg',
  './Jojo-Sprite/Boss-Secundário/BrufordAnime1.jpeg',
  "./Jojo-Sprite/Boss-Secundário/D'arby.jpeg",
  './Jojo-Sprite/Boss-Secundário/Devo-Jojo.jpeg',
  './Jojo-Sprite/Boss-Secundário/Diego.jpeg',
  './Jojo-Sprite/Boss-Secundário/Dragoa.jpeg',
  './Jojo-Sprite/Boss-Secundário/EsidisiRender.jpeg',
  './Jojo-Sprite/Boss-Secundário/Foo_Fighers.jpeg',
  './Jojo-Sprite/Boss-Secundário/Formaggio.jpeg',
  './Jojo-Sprite/Boss-Secundário/Ghiaccio.jpeg',
  './Jojo-Sprite/Boss-Secundário/Gweens.jpg',
  './Jojo-Sprite/Boss-Secundário/Illuso.jpeg',
  './Jojo-Sprite/Boss-Secundário/Jack_Jojo.jpeg',
  './Jojo-Sprite/Boss-Secundário/Johngalli A.jpeg',
  './Jojo-Sprite/Boss-Secundário/Keicho.jpeg',
  './Jojo-Sprite/Boss-Secundário/N_Doul.jpeg',
  './Jojo-Sprite/Boss-Secundário/Polpo.jpeg',
  './Jojo-Sprite/Boss-Secundário/Poor_Tom.jpeg',
  './Jojo-Sprite/Boss-Secundário/Prosciutto_Pesci.jpeg',
  './Jojo-Sprite/Boss-Secundário/Rikiel-Jojo.jpeg',
  './Jojo-Sprite/Boss-Secundário/Ringo.jpeg',
  './Jojo-Sprite/Boss-Secundário/Rohan.jpeg',
  './Jojo-Sprite/Boss-Secundário/Santana.jpeg',
  './Jojo-Sprite/Boss-Secundário/Shigechi.jpeg',
  './Jojo-Sprite/Boss-Secundário/Sportsmaxx.jpeg',
  './Jojo-Sprite/Boss-Secundário/Tamaki Damo.jpeg',
  './Jojo-Sprite/Boss-Secundário/Tarkus.jpeg',
  './Jojo-Sprite/Boss-Secundário/Terence_Anime.jpeg',
  './Jojo-Sprite/Boss-Secundário/Vanilla_Ice.jpeg',
  './Jojo-Sprite/Boss-Secundário/Wamuu.jpeg',
  './Jojo-Sprite/Boss-Secundário/Yotsuyu_Yagiyama.jpeg',
  './Jojo-Sprite/Boss-Secundário/Yukako_Fullbody.jpeg',
  './Jojo-Sprite/Boss-Secundário/versus.jpeg',
  './Jojo-Sprite/Chefe-Final/Diavolo.jpeg',
  './Jojo-Sprite/Chefe-Final/Dio_1.jpeg',
  './Jojo-Sprite/Chefe-Final/Dio_3.jpeg',
  './Jojo-Sprite/Chefe-Final/John Rod.jpeg',
  './Jojo-Sprite/Chefe-Final/Kars.jpeg',
  './Jojo-Sprite/Chefe-Final/Kars_2.jpeg',
  './Jojo-Sprite/Chefe-Final/Kira_2.jpeg',
  './Jojo-Sprite/Chefe-Final/Pucci.jpeg',
  './Jojo-Sprite/Chefe-Final/Wonder Of You + Toru.jpeg',
  './Jojo-Sprite/Chefe-Final/funny-valentine.jpeg',
  './Jojo-Sprite/Chefe-Final/kira_1.jpeg',
  './Jojo-Sprite/Chefe-Secreto/DioOverHeaven/idle.webp',
  './Jojo-Sprite/Protagonista/Gappy.jpeg',
  './Jojo-Sprite/Protagonista/Giorno.jpeg',
  './Jojo-Sprite/Protagonista/Jodio.jpeg',
  './Jojo-Sprite/Protagonista/Johnny_anime_png.jpeg',
  './Jojo-Sprite/Protagonista/Jolyne.jpeg',
  './Jojo-Sprite/Protagonista/Jonathan.jpeg',
  './Jojo-Sprite/Protagonista/Joseph.jpeg',
  './Jojo-Sprite/Protagonista/Josuke.jpeg',
  './Jojo-Sprite/Protagonista/JotaroAnime3.jpeg',
].map((path) => [
  path,
  typeof document === 'undefined' ? path : new URL(path, document.baseURI).href,
]);

const normalize = (value) => String(value)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('pt-BR')
  .replace(/[^a-z0-9]/g, '');

const aliases = Object.freeze({
  jonathan: ['Jonathan Joestar'],
  joseph: ['Joseph Joestar'],
  jotaro: ['Jotaro Kujo', 'JotaroAnime3'],
  josuke4: ['Josuke Higashikata', 'Josuke'],
  giorno: ['Giorno Giovanna'],
  jolyne: ['Jolyne Cujoh'],
  johnny: ['Johnny Joestar', 'Johnny_anime_png'],
  gappy: ['Josuke Higashikata (Gappy)', 'Gappy'],
  jodio: ['Jodio Joestar'],
  'will a. zeppeli': ['Wii A Zeppiin', 'Will A Zeppeli'],
  'diego brando alternativo': ['Diego Brando', 'Diego'],
  'diego brando': ['Diego'],
  'dio': ['Dio_3', 'Dio_1'],
  'dio brando': ['Dio_1', 'Dio'],
  'kosaku kawajiri': ['Kira_1'],
  'kosaku': ['Kira_1'],
  'enrico pucci': ['Pucci'],
  'yoshikage kira': ['Kira_2', 'kira_1', 'Yoshikage Kira', 'Kira'],
  'kars': ['Kars_2', 'Kars'],
  'esidisi': ['EsidisiRender'],
  'foo fighters': ['Foo_Fighers'],
  'sports maxx': ['Sportsmaxx'],
  'n doul': ['N_Doul'],
  'devo': ['Devo-Jojo'],
  'd arby': ["D'arby"],
  'daniel j d arby': ["D'arby"],
  'bruno bucciarati': ['Bucciarati'],
  'will a zeppeli': ['Wii A Zeppiin', 'Will A Zeppeli'],
  'jotaro kujo': ['JotaroAnime3'],
  'noriaki kakyoin': ['Noriaki Kakyoin', 'Kakyoin'],
  'jean pierre polnareff': ['Jean Pierre Polnareff', 'Polnareff'],
  'wonder of u': ['Wonder Of You + Toru', 'Wonder Of You', 'Tooru', 'Toru'],
  tooru: ['Tooru', 'Toru', 'Wonder Of You + Toru'],
  'dio over heaven': ['Dio Over Heaven'],
});
const normalizedAliases = new Map(Object.entries(aliases).map(([name, candidates]) => [normalize(name), candidates]));

export const spriteAssets = Object.freeze(fileUrls
  .map(([path, originalUrl]) => {
    const parts = path.split('/');
    const isSecretBossAnimation = parts[2] === 'Chefe-Secreto' && parts[3] === 'DioOverHeaven';
    const fileName = parts.at(-1);
    const directory = isSecretBossAnimation ? parts[2] : parts.at(-2);
    const name = isSecretBossAnimation ? 'Dio Over Heaven' : fileName.replace(/\.[^.]+$/, '');
    const folder = animationFolder(directory, name);
    const resolvedPath = folder
      ? `./Jojo-Sprite/${directory}/${encodeURIComponent(folder)}/idle.webp`
      : path;
    const url = typeof document === 'undefined'
      ? originalUrl
      : new URL(resolvedPath, document.baseURI).href;
    return {
      key: `character-${normalize(directory)}-${normalize(name)}`,
      url,
      path: resolvedPath,
      directory,
      name,
      normalizedName: normalize(name),
      comparableName: normalize(name).replace(/\d+$/, ''),
      isSpriteSheet: Boolean(folder),
    };
  })
  .sort((first, second) => first.path.localeCompare(second.path)));

export function resolveSpriteAsset(role, ...names) {
  const directory = ROLE_DIRECTORIES[role];
  if (!directory) return null;
  const requested = names.flat(Infinity).filter(Boolean);
  // Keep the caller's priority: character ids and explicit aliases should win
  // over incidental word fragments in a longer display name.
  const normalizedNames = new Map();

  requested.forEach((name, requestIndex) => {
    const normalized = normalize(name);
    if (!normalized) return;
    const add = (candidate, penalty = 0) => {
      const score = 1000 - requestIndex * 20 - penalty;
      normalizedNames.set(candidate, Math.max(normalizedNames.get(candidate) || 0, score));
    };
    add(normalized);
    for (const token of String(name).split(/[^\p{L}\p{N}]+/u)) {
      const normalizedToken = normalize(token);
      if (normalizedToken.length > 2) add(normalizedToken, 100);
    }
    for (const [aliasIndex, alias] of (normalizedAliases.get(normalized) || []).entries()) {
      add(normalize(alias), aliasIndex + 1);
    }
  });

  if (normalizedNames.size === 0) return null;
  const matches = spriteAssets.filter((asset) => asset.directory === directory)
    .map((asset) => {
      let score = 0;
      for (const [candidate, priority] of normalizedNames) {
        if (candidate === asset.normalizedName) score = Math.max(score, priority + 20);
        else if (candidate === asset.comparableName) score = Math.max(score, priority + 16);
        else if (asset.normalizedName.startsWith(candidate)) score = Math.max(score, priority + 5);
        else if (asset.comparableName.startsWith(candidate)) score = Math.max(score, priority + 3);
      }
      return { asset, score };
    })
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score || first.asset.path.localeCompare(second.asset.path));

  return matches[0]?.asset || null;
}

export function characterSprite(character) {
  return resolveSpriteAsset('protagonist', character.id, character.short, character.name);
}

export function allySprite(character) {
  return resolveSpriteAsset('ally', character.id, character.name, character.short);
}

export function prepareSpriteImage(image, maxWidth = 256, maxHeight = 384) {
  const sourceWidth = image.naturalWidth || image.width;
  const sourceHeight = image.naturalHeight || image.height;
  const ratio = Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight, 1);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(sourceWidth * ratio));
  canvas.height = Math.max(1, Math.round(sourceHeight * ratio));
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  const { data, width, height } = pixels;
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let read = 0;
  let write = 0;
  const isLightBackground = (index) => {
    const red = data[index];
    const green = data[index + 1];
    const blue = data[index + 2];
    return data[index + 3] > 0 && Math.min(red, green, blue) > 224 && Math.max(red, green, blue) - Math.min(red, green, blue) < 28;
  };
  const enqueue = (pixel) => {
    if (visited[pixel] || !isLightBackground(pixel * 4)) return;
    visited[pixel] = 1;
    queue[write] = pixel;
    write += 1;
  };

  for (let x = 0; x < width; x += 1) {
    enqueue(x);
    enqueue((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    enqueue(y * width);
    enqueue(y * width + width - 1);
  }

  while (read < write) {
    const pixel = queue[read];
    read += 1;
    data[pixel * 4 + 3] = 0;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    if (x > 0) enqueue(pixel - 1);
    if (x < width - 1) enqueue(pixel + 1);
    if (y > 0) enqueue(pixel - width);
    if (y < height - 1) enqueue(pixel + width);
  }

  context.putImageData(pixels, 0, 0);
  // Reduce the portrait to a small pixel grid, then enlarge with nearest-neighbor
  // sampling so the original folder art becomes a deliberate pixel-art sprite.
  const pixelCanvas = document.createElement('canvas');
  pixelCanvas.width = Math.max(24, Math.round(canvas.width / 5));
  pixelCanvas.height = Math.max(32, Math.round(canvas.height / 5));
  const pixelContext = pixelCanvas.getContext('2d');
  pixelContext.imageSmoothingEnabled = true;
  pixelContext.drawImage(canvas, 0, 0, pixelCanvas.width, pixelCanvas.height);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingEnabled = false;
  context.drawImage(pixelCanvas, 0, 0, canvas.width, canvas.height);
  const depthCanvas = document.createElement('canvas');
  depthCanvas.width = canvas.width + 14;
  depthCanvas.height = canvas.height + 14;
  const depthContext = depthCanvas.getContext('2d');
  depthContext.imageSmoothingEnabled = false;
  depthContext.filter = 'brightness(0.16) saturate(0)';
  for (let depth = 12; depth >= 2; depth -= 2) {
    depthContext.globalAlpha = 0.36;
    depthContext.drawImage(canvas, 4 + depth, 2 + Math.round(depth * 0.42));
  }
  depthContext.filter = 'none';
  depthContext.globalAlpha = 0.75;
  depthContext.shadowColor = '#d8e7b5';
  depthContext.shadowBlur = 3;
  depthContext.shadowOffsetX = -2;
  depthContext.shadowOffsetY = -2;
  depthContext.drawImage(canvas, 4, 1);
  depthContext.globalAlpha = 1;
  depthContext.shadowColor = 'transparent';
  depthContext.shadowBlur = 0;
  depthContext.shadowOffsetX = 0;
  depthContext.shadowOffsetY = 0;
  depthContext.drawImage(canvas, 4, 1);
  return depthCanvas;
}

export function spriteAnimationFrame(mode, elapsed, phase = 0) {
  const frameRates = { idle: 3, walk: 9, attack: 15, special: 15 };
  const frameRate = frameRates[mode];
  if (!frameRate) throw new RangeError(`Animação de sprite inválida: ${mode}`);
  return ((Math.floor(Math.max(0, elapsed) * frameRate + phase) % 4) + 4) % 4;
}

export function resolveSpriteAction(frames, attacking, moving, attackAction = 'special') {
  if (attacking) {
    // Keep zero-based game slots distinct from one-based artwork filenames.
    const artworkAction = /^skill-slot-[0-2]$/.test(attackAction)
      ? `skill-${Number(attackAction.slice(-1)) + 1}`
      : attackAction;
    return frames?.[artworkAction] ? artworkAction : frames?.special ? 'special' : 'idle';
  }
  if (moving) return frames?.walk ? 'walk' : 'idle';
  return frames?.idle ? 'idle' : 'walk';
}

function cropSpriteSheetFrame(image, index) {
  if (image.naturalWidth % 4 !== 0) {
    throw new Error(`A folha precisa ter quatro quadros horizontais iguais (${image.naturalWidth} px).`);
  }
  const frameWidth = image.naturalWidth / 4;
  const frame = document.createElement('canvas');
  frame.width = frameWidth;
  frame.height = image.naturalHeight;
  const context = frame.getContext('2d');
  context.imageSmoothingEnabled = false;
  context.drawImage(image, index * frameWidth, 0, frameWidth, image.naturalHeight, 0, 0, frameWidth, image.naturalHeight);
  return frame;
}

async function loadCharacterAnimationFrames(asset, sprite) {
  const actions = ['idle', 'walk', 'special', 'skill-1', 'skill-2', 'skill-3'];
  const frames = {};
  const folder = animationFolder(asset.directory, asset.name);
  if (!folder) return;
  await Promise.all(actions.map(async (action) => {
    try {
      const url = new URL(`./Jojo-Sprite/${asset.directory}/${encodeURIComponent(folder)}/${action}.webp`, document.baseURI);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const image = new Image();
      image.decoding = 'async';
      image.src = url.href;
      await image.decode();
      if (image.naturalWidth % 4 !== 0) {
        throw new Error(`A folha precisa ter quatro quadros horizontais iguais (${image.naturalWidth} px).`);
      }
      frames[action] = Array.from({ length: 4 }, (_, index) => cropSpriteSheetFrame(image, index));
    } catch (error) {
      console.warn(`Animação indisponível: ${asset.name}/${action}`, error);
    }
  }));
  if (frames.idle) {
    frames.attack = frames.idle;
    sprite.frames = frames;
    sprite.isCharacterAnimation = true;
  }
}

function imageMimeType(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
  if (String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP') return 'image/webp';
  return 'application/octet-stream';
}

export async function loadSpriteImages(requestedAssets = spriteAssets, onProgress = () => {}) {
  const assets = [...new Map(requestedAssets.filter(Boolean).map((asset) => [asset.key, asset])).values()];
  const prepared = new Map();
  const queue = [...assets];
  let completed = 0;
  const loadNext = async () => {
    while (queue.length) {
      const asset = queue.shift();
      let objectUrl;
      try {
        const response = await fetch(asset.url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const bytes = await response.arrayBuffer();
        const blob = new Blob([bytes], { type: imageMimeType(new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 12))) });
        objectUrl = URL.createObjectURL(blob);
        const image = new Image();
        image.decoding = 'async';
        image.src = objectUrl;
        await image.decode();
        const previewImage = asset.isSpriteSheet ? cropSpriteSheetFrame(image, 0) : image;
        const sprite = prepareSpriteImage(previewImage);
        await loadCharacterAnimationFrames(asset, sprite);
        prepared.set(asset.key, sprite);
      } catch (error) {
        console.warn(`Sprite indisponível, usando fallback: ${asset.path}`, error);
      } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        completed += 1;
        onProgress(completed, assets.length);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(2, assets.length) }, () => loadNext()));
  return prepared;
}
