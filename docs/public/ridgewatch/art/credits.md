# 赤岭防线 · 场景、装甲与导弹素材

- 车体、炮塔、履带与车载设备由本项目建模和驱动。装甲材质使用 Rob Tuytel 的 [Green Metal Rust](https://polyhaven.com/a/green_metal_rust)，保留漫反射、法线和遮蔽度／粗糙度／金属度信息，另叠加迷彩、编号与污渍。
- 上午云层使用 Greg Zaal 拍摄、Jarod Guest 整理的 [Kloofendal 38d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_38d_partly_cloudy_puresky)。取全景上半球并压缩为 4096 × 1024 的 WebP，由天空着色器调整投影与色温。
- 午后与夜晚天空使用 Dimitrios Savva、Greg Zaal、Jarod Guest 的 [Belfast Sunset (Pure Sky)](https://polyhaven.com/a/belfast_sunset_puresky)。
- 上述纹理以及植被、地表素材按 [Poly Haven CC0](https://polyhaven.com/license) 发布。
- 远处山脊采用 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) 的美国内华达山脉高程样本，数据来源包括 USGS National Elevation Dataset。参见 [Mapzen 数据说明](https://www.mapzen.com/blog/elevation/)。本项目将高程重投影为固定炮位的环形远景，另行处理坡度、积雪、雾与光照。近处可交互地形由程序生成，战场为虚构地点。

## 追踪导弹

[AIM-120 AMRAAM missile](https://sketchfab.com/3d-models/aim-120-amraam-missile-e52d37a110004e1480465bc6b0943ebc) by [RickSlash](https://sketchfab.com/rickslash), licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

`public/art/missile.glb` 来自 [AllenAI Objaverse 的公开模型存档](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-062/e52d37a110004e1480465bc6b0943ebc.glb)，保留原始署名、许可和三张材质贴图。游戏加载时将 17 个部件合并成一个实例网格，调整比例、朝向、色调、粗糙度与金属度，并绘制接缝、漆面磨损、喷口反光、尾焰及烟迹。弹道和飞行节奏为游戏设计。


# 步兵与空降兵素材

[Military tactical suit (LowPolyGameReady)](https://sketchfab.com/3d-models/military-tactical-suit-lowpolygameready-ef698ce36b1545a78ce592dd3db4c7ed) by [DanlyVostok (1799danly)](https://sketchfab.com/1799danly), licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

`public/art/troop-body.glb` 采用 [cktang88 提供的该独立模型压缩副本](https://github.com/cktang88/3d-fps/blob/main/public/assets/models/characters/soldier_tac.glb)，保留作者及许可元数据。该版本合并了部分网格，以 WebP 压缩贴图并移除了动画。本项目调整模型姿态和比例，增加材质臂带，新增持枪、步态、空降、射击等动作及原创武器。

`public/art/troop-lod.bin` 由本项目按服装部件对上述模型离线简化得到，包含中、远景两组网格索引。人物三档共用原模型的材质、顶点、骨骼和蒙皮权重。生成脚本见 `tools/troop-lod.mjs`。


# Ridgewatch terrain

Ridgewatch generates the terrain, watchtowers, defenses, and plant placement procedurally. The local WebP files use 1K and 2K textures and plant models distributed by [Poly Haven under CC0](https://polyhaven.com/license). The three foliage atlases contain 13 offline renders of individual glTF plants. Each plant faces the fixed gun position. The base-*.webp files are downscaled previews of their matching land-*.webp originals for the first frame.

| Local file in public/art | Source | Artist |
|---|---|---|
| land-dust.webp, land-dust-n.webp | [Dry Ground Rocks](https://polyhaven.com/a/dry_ground_rocks), diffuse and OpenGL normal | Rob Tuytel |
| land-hay.webp | [Withered Grass](https://polyhaven.com/a/withered_grass), diffuse | Charlotte Baglioni |
| land-moss.webp | [Sparse Grass](https://polyhaven.com/a/sparse_grass), diffuse | Amal Kumar |
| land-stone.webp | [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry), diffuse | Dimitrios Savva and Rico Cilliers |
| land-outcrop.webp, land-outcrop-n.webp | [Aerial Rocks 04](https://polyhaven.com/a/aerial_rocks_04), diffuse and OpenGL normal | Rob Tuytel |
| land-terrain.webp, land-terrain-n.webp | [Aerial Ground Rock](https://polyhaven.com/a/aerial_ground_rock), diffuse and OpenGL normal | Rob Tuytel |
| land-soil.webp | [Dirt Aerial 02](https://polyhaven.com/a/dirt_aerial_02), diffuse | Rob Tuytel |
| land-canvas.webp, land-canvas-n.webp | [Hessian 380](https://polyhaven.com/a/hessian_380), diffuse and OpenGL normal | colormass and Rico Cilliers |
| land-fir.webp | [Fir Sapling Medium](https://polyhaven.com/a/fir_sapling_medium), 3 tree renders | Rob Tuytel and Rico Cilliers |
| land-grass.webp | [Grass Medium 02](https://polyhaven.com/a/grass_medium_02), 5 grass renders | Rico Cilliers |
| land-scrub.webp | [Wild Rooibos Bush](https://polyhaven.com/a/wild_rooibos_bush), 5 shrub renders | James Ray Cock and Jenelle van Heerden |


# 赤岭防线 · 实录音效来源

## Gunfire and launcher

Each linked Wikimedia Commons entry identifies the credited author and labels the work as U.S. public domain under the government-work notice. These are audio extracts from military training footage, with no endorsement claimed. No claim of CC0, or of equivalent status in other jurisdictions. Only the four sources below were selected.

- m2 — [M2 browning.webm](https://commons.wikimedia.org/wiki/File:M2_browning.webm), Markus Rauchenberger, U.S. military / DoD, [DVIDS 914247](https://www.dvidshub.net/video/914247/4-2cr-m2-50-caliber-machine-gun-live-fire-range). M2 machine gun attacks mg1, mg2, mg3.
- m4 — [SOCAFRICA Soldiers Conduct M4 Carbine Qualification](https://commons.wikimedia.org/wiki/File:SOCAFRICA_Soldiers_Conduct_M4_Carbine_Qualification_%281033185%29.webm), Lucien Phillips, U.S. Army, [DVIDS 1033185](https://www.dvidshub.net/video/1033185). M4 single shots rifle1, rifle2, rifle3.
- gun2 — [Artillery Battery Barrage • U.S.-ROK Marines Live-Fire](https://commons.wikimedia.org/wiki/File:Artillery_Battery_Barrage_%E2%80%A2_U.S.-ROK_Marines_Live-Fire.webm), SGT Mark Brejcha, credited by Wikimedia Commons under PD-USGov-Military-Air Force. Howitzer shots used for howitzer and the low-frequency layer of boom. The exercise involved two models of howitzer.
- at — [M136A1 AT4CS-RS firing](https://commons.wikimedia.org/wiki/File:M136A1_AT4CS-RS_firing.webm), Spc. Rolyn Kropf, U.S. Army, [DVIDS 704502](https://www.dvidshub.net/video/704502/4-2-cavalry-regiment-at4-range). AT4 firing, layered under the missile launch.

## Aircraft

- [F18 Super Hornet Fly Over.mp3](https://freesound.org/people/Pack489/sounds/203546/) by Pack489, recorded at the 2009 Dayton Air Show. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [HQ preview](https://cdn.freesound.org/previews/203/203546_199611-hq.mp3), used for jet and jetTail.

## Vehicles

The wheeled carrier uses a mix of heavy vehicle recordings, not a recording of one specific APC model. These Freesound files are offered under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

- Engine under load — kyles, [Mack diesel semi](https://freesound.org/people/kyles/sounds/453628/), [HQ preview](https://cdn.freesound.org/previews/453/453628_612689-hq.mp3).
- Idle — YellowJacketStudios, [FORD LTL 9000 engine start and idle](https://freesound.org/people/YellowJacketStudios/sounds/435656/), [HQ preview](https://cdn.freesound.org/previews/435/435656_2347916-hq.mp3).
- Tyres — felix.blume, [front wheel on a gravel dirt road](https://freesound.org/people/felix.blume/sounds/685231/), [HQ preview](https://cdn.freesound.org/previews/685/685231_1661766-hq.mp3).
- Brake — Filmscore, [Hydraulic Truck Brakes](https://freesound.org/people/Filmscore/sounds/823069/), [HQ preview](https://cdn.freesound.org/previews/823/823069_843915-hq.mp3).
- Pulling away — kyles, [heavy diesel, Saravena, Colombia](https://freesound.org/people/kyles/sounds/405086/), [HQ preview](https://cdn.freesound.org/previews/405/405086_612689-hq.mp3). The recordist did not identify the exact vehicle.

The tank adds tread and drivetrain noise from the U.S. Army's [M1 Abrams recording](https://commons.wikimedia.org/wiki/File:M1_Abrams_Running_over_Car_Mosul_Iraq_2008.webm). Wikimedia Commons lists it as a U.S. government work in the public domain in the United States. Only the rolling sound from 44.40 to 48.86 seconds was extracted.

## Edits and rebuild

All excerpts were trimmed, high-pass filtered, faded, level adjusted and transcoded to 24 kHz mono MP3. The packed clips live in public/art/field-v2.bin. The engine mixes them with synthesized mechanisms, muzzle transients, turbine noise, blast pressure and debris. Contact, ricochet, incoming rounds, radio squelch, wind and other cues are synthesized. Attribution is included for provenance. No affiliation or endorsement is implied.

The game and standard build require no separate downloads. To regenerate the bank from the recordings, save the 240p VP9 WebM transcodes of m2 and gun2 from Commons, plus the original m4 and at WebM uploads. Decode each into a 48 kHz mono WAV with the corresponding short name (for example, `ffmpeg -i m2.webm -vn -ac 1 -ar 48000 -c:a pcm_s16le m2.wav`). Decode the 240p VP9 Abrams transcode into abrams.wav the same way. Save the six Freesound HQ previews as 203546.mp3, 453628.mp3, 435656.mp3, 685231.mp3, 823069.mp3 and 405086.mp3 in the same directory. Run `node tools/field-bank.mjs /path/to/recordings` with FFmpeg and libmp3lame installed. The script contains the trim and gain settings. After decoding, the game joins the ends of each continuous vehicle recording with a 140 ms crossfade.
