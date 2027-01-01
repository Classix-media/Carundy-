# Carundy m446 — memory-aware effect caching and frame-coalesced rendering.

## m446 performance maintenance

- Added a memory-budgeted least-recently-used cache for expensive effect intermediates. The cache now considers estimated pixel-buffer memory as well as entry count, with a smaller budget on lower-memory devices. Oversized results are still rendered for the current operation but are not retained in the cache.
- Kept the existing effect renderers, effect parameters, compositing modes and export paths intact. No effects were removed or replaced with weaker approximations.
- Changed the central render request scheduler to coalesce repeated requests directly onto the next animation frame, removing an unnecessary timer hop.
- These are targeted source-level optimisations, not a claim that all large projects are now smooth. Actual before/after profiling on the Redmi 15C and representative large projects is still required.


# Carundy m444. Layers under the one being edited are cached while a finger is down.

# Carundy m443. Layers list and reorder fixed, white canvas recovery, colour code without keyboard.

# Carundy m442. Stripe glass: black lines at the page edge removed.

# Carundy m441. Stripe glass: no black lines at page edges; softer poster look below Highlights 25.

# Carundy m440. Stripe glass low Highlights: curved light sweeps as on real reeded glass.

# Carundy m439. Stripe glass low Highlights rebuilt from measured rib profile.

# Carundy m438. Stripe glass: soft satin pattern at low Highlights; glossy look kept.

# Carundy m437. Stripe glass: real frost, deeper ribs, thick side edge, no white wash.

# Carundy m436. Stripe glass runs on the graphics chip: continuous ribs, real frost, no drawn lines.

# Carundy m435. Stripe glass: natural uneven ribs, shine takes the picture colour, no lines at low Highlights.

# Carundy m434. Stripe glass: Highlights goes from soft to glossy; thick side edge, no streaks.

# Carundy m433. Stripe glass: frosted depth, crisp rib steps, faint shine.

# Carundy m432. Stripe glass: subtle gloss, stronger bending, new Moru slider (0 = off).

# Carundy m431. Stripe glass: balanced refraction, adjustable shine, soft glass edge.

# Carundy m430. New Stripe glass: curved ribs, no drawn lines or side outline.

# Carundy m391. Mesh/rotate/perspective as before; blended artwork bends with the folds underneath.

# Carundy m389. Effects and blend modes stay on masked layers; Independent Blending shows folds in every mode.

# Carundy m388. Independent Blending switch in the Blend panel.

# Carundy m387. Online first, failures shown, on-phone only if you choose it. Large photos enhance online. Needs the updated server.

# Carundy m386. Online Enhance (photos up to 1600px) on the same Hugging Face Space.

# Carundy m385. Online Remove BG uses a Hugging Face Space (address in online.js).

# Carundy m384. Online Remove BG (set the address in online.js); lighter smart brush; 100 MB model removed.

# Carundy m382. One touch restores the whole subject or clears the whole backdrop.

# Carundy m381. Remove BG as in m378; Smart brushes follow edges around the finger.

# Carundy m380. Remove BG can no longer wipe the photo.

# Carundy m379. AI checks the quick cut; Smart brush acts while moving.

# Carundy m378. Remove BG: objects use one small model; it loads while the photo is open.

# Carundy m377. Remove BG: quick method first; cream clothing and straps kept on white backdrops.

# Carundy m376. Landscape tablet home: side rail and desktop grid.

# Carundy m374. Crop and rotate bar matches the app toolbar, with a tablet layout.

# Carundy m373. Smart objects keep 3D posture, 3D edge refinements, fresh font search, photo crop and rotate, guest cleanup, Metal tile.

# Carundy m372. Google sign-in and Drive app-data sync. Apple sign-in removed.

# Carundy m371. Continue with Google button shows beside Apple.

# Carundy m370. Guest projects are not saved or moved into accounts.

# Carundy m369. Pinch to zoom in the photo editor.

# Carundy m368. Grading saturation goes below 0 to black and white, per tone.

# Carundy m367. Photo editor has a teal Export pill.

# Carundy m366. More room above the AI tags, tablet canvas stays put, tools open on their start screen.

# Carundy m365. Working blur stays on the page, photo stays inside the canvas, Enhance undo, select-a-photo card for Heal, Remove BG and Enhance.

# Carundy m364. Removed Pores from the Skin tool.

# Carundy m352. Skin pores are tiny rounded light-catching swells.

# Carundy m348. Skin pores use real photographed skin relief.

# Carundy m347. Skin pores are a connected skin grain that holds up when sharpened.

# Carundy m346. AI tags fixed. Skin pores: Pore size slider, smoother, works on washed skin.

# Carundy m345. Finer, faster Skin pores. Remove BG tool button reads BG. AI tags balanced.

# Carundy m344. Heal tool (Spot, Skin, Pores). Remove BG and Enhance headers match Pen, Enhance has help. Yellow AI tags. Tablet banner matches the phone.

# Carundy m343. Tablet: zoom keeps the picture, rail icon opens and closes Remove BG and Enhance, panels sit lower. Remove BG: one Undo on top, no Redo, Compare or Download; sliders share a row. Enhance: no Download.

# Carundy m339. Email, canvas zoom, Enhance panel, matching buttons, steady blur, object AI first for products.

# Carundy m338. Projects search bar: menu left, magnifier right.

# Carundy m337. Home heading restored; My Projects applies to the Projects page only.

# Carundy m336. My Projects heading; smaller picture, lighter name and email in the header.

# Carundy m335. Tap the Remove BG title to fold the panel.

# Carundy m334. Eraser panel floats and has Compare; no Enhance pill; blur stays on the page.

# Carundy m328. Faster flat backdrops, peeled colour rim, Smart Erase keeps the outline.

# Carundy m327. Smart Restore: one dab brings back the whole erased piece, not the backdrop.

# Carundy m326 also: tighter edge rule keeps same-colour jackets.

# Carundy m326. Smart Restore stays near the brush.

# Carundy m325. Cleaner cut-out rim; portraits skip the slow object AI.

# Carundy m324. Object AI starts reading the photo as soon as it opens.

# Carundy m323. Remove BG: instant path for smooth, gradient and glow backdrops.

# Carundy m322. Remove BG: object AI finds product photos by shape first; older rules are the backup.

# Carundy m321. AI Pro removed; same as m319.

# Carundy m319. Object rule: finer outline pass, less backdrop rim.

# Carundy m318. Remove BG: object rule for product photos (texture and shape, not colour alone).

# Carundy m305. Smoother, crisp-edged Enhance; AI button removed.

# Carundy m304. Optional AI clarity button using a small free model on the phone.

# Carundy m303. Enhance is offline and fast again; AI download removed.

# Carundy m302. AI model rebuilds photos up to 1280px at double size.

# Carundy m301. Enhance only cleans: no sharpening or added detail.

# Carundy m300. Every photo gets a light clean and larger output for zooming.

# Carundy m299. Gentle enhance that leaves pores and grain alone; sliders removed.

# Carundy m298. Enhance repairs soft photos and goes gently on clear ones.

# Carundy m297. Enhance removes heavy noise; Grain clean sets itself.

# Carundy m296. Enhance: visible effect, pinch zoom like Remove BG.

# Carundy m295. Fixes the torn picture in Enhance.

# Carundy m294. Enhance photo: texture-safe detail, plus AI detail for small photos.

# Carundy m293. Smooth skin edges after Remove BG.

# Carundy m292. Removes sky or backdrop blend left on the edges.

# Carundy m291. Edge cleanup now only recolours; it no longer shrinks the outline.

# Carundy m290. AI cut-outs: background fringe cleanup on edges.

# Carundy m289. Remove BG: busy rooms go to the AI person cut-out.

# Carundy m288. Fixes m285 clothing protection putting glow backdrops back.

# Carundy m287. Remove BG: hair edge tint and loose bits cleanup.

# Carundy m286. Remove BG on coloured backdrops now checks the AI person detector so same-colour clothes stay.

# Carundy m285. Remove BG: added a backdrop guard so same-colour clothes are spared. Condensed unchanged.

# Carundy m284. Tighter banner text, smaller Start creating pill.

# Carundy m283. Slightly bigger quick tool icons.

# Carundy m282. Original Premier, projects screen fix, banner art nearer the text, AI tags, View all.

# Carundy m281. New, larger banner illustration (upload hero-art.png).

# Carundy m280. Plain beanie on Premier.

# Carundy m279. Premier in teal, smaller spaced quick tools, popped-out AI tags.

# Carundy m278. New banner illustration (upload hero-art.png, delete hero-art.svg).

# Carundy m277. New banner art (upload hero-art.svg), sharp project previews, search result and View all fixes.

# Carundy m276. Premier looks the same in the search bar and the chat.

# Carundy m275. New bottom bar icons with Home, project search and a 3-across project grid.

# Carundy m274. Screen film removed from the tablet art.

# Carundy m273. Home bottom bar, shorter banner text, tablet art without the white rim.

# Carundy m272. Removes the green cast on dark hair edges after Remove BG.

# Carundy m271. Removed the "Done. Choose Erase or Restore" message in Remove BG.

# Carundy m270. A second smooth backdrop colour is removed up to the outline, keeping textured clothes of the same colour.

# Carundy m269. Coloured backdrops: cleared up to the outline so same-colour clothes stay; backdrop tint removed from hair edges.

# Carundy m268. Smart Erase and Restore: touch part of a region and the whole region follows. Condensed unchanged.

# Carundy m267. Painted checkerboards: trapped squares follow the square pattern, loose specks are swept, white objects stay.

# Carundy m266. Remove BG recognises painted "fake transparent" checkerboards and keeps the objects on them.

# Carundy m265. Remove BG zoom: up to 30x, follows your fingers, no accidental stroke when pinching, double tap to zoom in and out.

# Carundy m264. Reopening Remove BG keeps your original, so Erase and Restore still work after Done.

# Carundy m263. Faint objects survive on clean flat backdrops, pale things near the bottom are no longer taken as shadow, smart brush stops at fainter edges.

# Carundy m262. Remove BG clears backdrop holes trapped inside hair on flat backdrops.

# Carundy m261. Remove BG clears the pale blur left around leaves and other strong-coloured objects on flat backdrops.

# Carundy m260. Remove BG is strict on perfectly flat backdrops: pale subjects (cream petals) stay, soft floor shadow goes.

# Carundy m245. Smart brush follows the AI outline on busy photos too; no colour guessing.

# Carundy m244. Smart Erase and Restore follow the exact Remove BG outline on plain and glow backdrops.

# Carundy m243. Remove BG peels the glow rim left around the subject on gradient backdrops.

# Carundy m242. Busy photos: general IS-Net AI model (people and objects), keeps the main near subject.

# Carundy m241. Remove BG handles gradient and glow backdrops and no longer punches holes in faces.

# Carundy m240. Remove BG clears flat coloured backdrops cleanly, Restore shows erased parts faded, smart brush stays under your finger.

# Carundy m239. Condensed fills dust streaks only deep inside the body, keeping edges clean.

# Carundy m238. Condensed: clean cut with no fill step, so no dark edges round dust.

# Carundy m237. Condensed: no brown haze round loose grain; the solid body of sand or powder is filled.

# Carundy m236. Condensed clears the black between outer grains and keeps inner dust streaks solid.

# Carundy m235. Condensed no longer paints the backdrop back in or splits the photo into bands: one method for every element.

# Carundy m234. Condensed removes coloured backdrops too, keeping both dark and light dust or grain.

# Carundy m233. Condensed keeps water, bubbles and glass see-through on dark backdrops instead of leaving black patches.

# Carundy m227. Home banner and its button have the same corner curve as the search bar.

# Carundy m226. New tablet artwork on the home banner (upload hero-tablet.webp too), smaller banner text and button, home animation ground matches Layers.

# Carundy m225. Phone home screen no longer scrolls.

# Carundy m224. Premier keyboard moves in one smooth step; soft ground back under the home animation.

# Carundy m223. Empty-home animation centred with a floor; Premier messages stay at the top; Remove BG header matches Edit photo.

# Carundy m222. Full-screen cut-out editor, smarter brush, panel height fix, home and chat spacing.

# Carundy m221. Remover polish, sensing brush, new home card art, structured tablet home, chat and toolbar fixes.

# Carundy m220. Update notice and visible version number.

# Carundy m219. Redesigned background remover, home creative card, tablet layout, sensing erase/restore, fixes.

# Carundy m218. New background remover studio (home and workspace), sharper edges, plain-backdrop and object support; natural 3D tilt; steady font panel.

# Carundy m217. 7 MB portrait background remover with sharper edges; much smaller JPG exports by default.

# Carundy m216. On-device AI background remover with erase/restore and Condensed mode; keyboard and droplet brush fixes.

# Carundy m215. Rotate X, Y, Z now turns face and 3D edges together.

# Carundy m214. Smooth droplet brush with ring; stronger droplets; font search A-Z; keyboard fix; 3D edges fix.

# Carundy m213. Droplets without outlines; soft broken trickles; denser fine drops.

# Carundy m212. New droplets (Pattern: drops to leaks), embossed frosted gold/silver, pinch zoom on brushes.

# Carundy m211. Original gold/silver gradients; Ultra export up to 3x; crisper frosted detail.

# Carundy m210. Gold and silver use the frosted pattern from the reference sheets.

# Carundy m209. Frosted foil gold and silver; droplets preview restored.

Rule for future work: heavy effects must size themselves with c.getTransform().a*DRGK so the SLOWD lag-sensing preview covers them (lighter only while touching, full on release, export untouched).

# Carundy m208. Droplet brush works; finer frosted gold and silver; cleaner bevel; lighter droplets.

# Carundy m207. Fixes the app sticking on the intro (m205 and m206).

# Carundy m206. The 5-second intro now includes loading time; fonts open from the saved copy.

# Carundy m204. Natural droplets, sharp fish eye, roomier tablet rail, 3D edges move without splitting and rotate further.

# Carundy m203. Tablet layout on phones is back to the original look, locked to fit every phone shape.

# Carundy m202. Layout lock for phones and tablets; tool names stay on one line.

# Carundy m200. Sharpen and Smooth blend now act on grain, halftone and fabric textures.

# Carundy m199. Stripe glass side edges are now real glass thickness, not an outline.

# Carundy m198. Cleaner stripe glass and edges, no rainbow on stripe or frosted glass, own Carundy folder, two share pills.

# Carundy m197. Gold and silver keep their texture in smart objects, faster conversion; Share project chooser; simpler project menu.

# Carundy m196. Much lighter, faster preview while handling a lagging effect.

# Carundy m195. Light preview only for the particular layer and effects that lagged.

# Carundy m194. Light preview only for heavy effects that lag while handled; full quality starts as soon as you let go.

# Carundy m193. On slow devices a light preview shows while you touch sliders, effects or layers, then sharpens.

# Carundy m191. The lighter sliding preview is used only when drawing is slow on this device.

# Carundy m190. Smart objects keep full quality; lighter preview only while sliding.

# Carundy m189. Frosted foil gold and silver; Texture 0% is fully smooth; new Texture size and Blur options; smart objects from effects are much faster.

# Carundy m188. Gold and silver back to the m186 look with a clearer foil texture; smart object button works with one layer.

# Carundy m187. Any single layer can become a smart object; sharper, more textured gold and silver; cleaner reflective 3D edges.

# Carundy m186. Gold and silver stay sharp while editing and in smart objects; 3D edges take the face colours; move edges on their own.

# Carundy m185. Text bar back to its original buttons; smaller desktop-style selection handles.

# Carundy m184. Easier text selection; tick on editing panels; canvas recording shows everything on a checker background; no raw photo flash on open; glass keeps curves and outlines; inner shadow stays inside the outline; smoother torn paper; single-corner perspective; skin pinch zoom; Carundy folder, GRB or ZIP projects; portrait only; letter buttons; old lasso and magic selections stay cleared after the tick.

# Carundy m173. Sharpen amount now goes up to 130.

# Carundy m172. Sharpen: stronger and cleaner, edges stay thin at every radius.

# Carundy m171. Sharpen is thin and crisp: no glow, no added contrast or colour pop.

# Carundy m170. Sharpen rebuilt on the graphics chip: loud high detail, sharp preview while sliding, small photos enlarged cleanly (up to 2x) before sharpening.

# Carundy m169. Sharpen: much higher texture detail (hair, skin, fabric, food).

# Carundy m168. Sharpen: higher micro detail with halo limiting.

# Carundy m167. Sharpen now lifts fine detail without bold outlines; blend styles are gentler.

# Carundy m166. Stronger, crisper Sharpen; Colour burn, Overlay, Hard light and Soft light now look distinct.

# Carundy m165. Sharpen added to Adjust: Normal, Lighten, Darken, Hard light, Soft light, Colour burn and Overlay, with Amount and Radius.

# Carundy m164. No layer copy after Erase, fills or Black and white. Magic lasso cuts the whole object cleanly off plain backgrounds.

# Carundy m163. Lasso and Magic wand: tick or Layers now keeps the selected object, not the background. Magic lasso is stronger, works with rough scribbles and has a Tolerance slider.

# Carundy m162. Clear grading sliders in dark and light. Inner fill, Outer fill and Black and white work on the photo itself, no extra layers.

# Carundy m158. Skin and Adjust icons no longer fade and open like Style. Help text one size. Clean grading wheel. Faster, easier grading sliders.

# Carundy m157. Magic lasso only selects; Erase and Fill are manual. New Skin icon. Skin and Adjust need a selected photo and have help. Grading has a smaller wheel with Hue, Saturation and Luminance. Intro logo built in; offline file sw.js included.

# Carundy m156. Magic lasso shows options after selecting; the chosen object stays chosen in Pen.

# Carundy m155. Magic lasso now removes the background as soon as you draw, keeping the subject.

# Carundy m154. Original Carundy lettering restored, cleaner Magic lasso edges, new Enhance and Skin icons.

# Carundy m153. Roomier "ca" icon, tighter intro, Skin and Adjust calculate in the background, Lasso has three separate types with a new Magic object finder.

# Carundy m152. Fixed the 3-second shake and blink in Edit photo (class name clash with the blinking-eye animation).

# Carundy m151. Skin and Adjust menus open as full panels like Pen; one render canvas reused while sliding; page bounce off.

# Carundy m150. Edit photo is now a standalone photo editor (not saved as a project), less memory use, full resolution adjustments, tidy Skin and Adjust menus.

# Carundy m149. Remove BG and Edit photo colours restored, Enhance on orange, twinkles removed from quick tools.

# Carundy m148. The logo mark is now your own image; only the words are coded.

# Carundy m147. New teal theme (#3D8989) and "ca" logo, tagline Create Beyond. New Enhance rose, twinkles removed from quick tools, smaller Glow butterfly.

# Carundy m146. Fixed: project list and bin now update without refreshing (duplicate "rl" id in the Enhance art). Six quick tools (Template and Tutorials not active yet). New Enhance, Glow and Frosted glass art; camera outlines removed; smaller bin dots and button text.

# Carundy m145. New art: Frosted glass (traffic lamp), Stripe glass (fluted tumbler), Glow (resting butterfly), Heal (serum dropper and aloe). Edit photo tile fixed and smaller. Bin ground reaches the card edges; bin items look like project rows with a dots menu.

# Carundy m144. New artwork for Enhance, Edit photo, Heal, Glow, Neon, Frosted glass (car mirror) and Stripe glass (glass tower and street lamp). New bin animation: lid hinged on the right, ball drops into the bin; more space around the caption.

# Carundy m143. Icons show the whole logo on every shape. Skin: new icons, tidy panel, plastic-skin pore treatment. Adjust tool (light, colour, mix, grading). Edit photo on the home screen. Bin for deleted projects and pages. 3D edges move the whole object. Duplicates are independent. Layer groups readable, each page has its own layers. Texture grain: amount and size only. Blur: Gaussian, Motion, Spin, Zoom, Glow, Sharpen. Magic wand and magic lasso made smarter, thinner outline. Higher image import and export quality. New illustrations.

# Carundy m142. New Carundy logo everywhere (rounded app icons, plus separate safe-zone icons so phones and tablets never crop it). Skin tool (Sculpt, Gloss, Detail brushes, non-destructive). Chromatic split released (Split, Anaglyph, Echo). Back curl removed from Paper curl. Texture is much lighter on budget phones. 3D edges are sharp and aligned. Layout: wide screens use tablet mode, light mode by default, tablet home has projects on the right, canvas stays centred when the layers panel opens, phone UI scales to the screen width.

# Carundy m141. Removed the Chrome shapes and chrome pen. FX tiles: Chrome slot is now Warp (Fisheye and Twirl), Grain is now Texture (Grain, Halftone, Fabric), Gaussian blur is now Blur (Gaussian, Motion, Spin, Zoom), Motion blur is now Droplets (water drops on a layer or the canvas background), Radial blur is now Sketch (pencil drawing with any colour or gradient), Halftone is now Pixelate. Grain is capped to the level of the reference and no longer changes when you zoom. Gold and silver are sharper at every zoom, and 3D edges take the gold or silver material on the sides (Round edges removed). Back curl fixed (no tearing at large sizes). Background effect panels use the same layout as layer panels. New illustrations for Paper curl, Pixelate, Droplets and Sketch.

# Carundy m140. Paper curl: new Rotate tab, Fill tab (colour and gradient of the sheet) and a Front curl / Back curl switch (the back curl bends away from you; each curl keeps its own direction, size, roll and curve, so one side can curl front and the other back). Grain rebuilt as real film grain (no blocks) with Type = Grain, Halftone or Fabric. Gold rebuilt as a foil metal with Metal = Gold or Silver, plus Gradient, Gradient angle, Gradient position, Texture, Bevel, Shine and Light angle (no glow, blur or sparkle). Chrome in FX now opens a gallery with no layer needed: Cube, 3D star, Chrome bubble, Crystal rings (all ray-traced glass with rainbow dispersion, with Rotate X/Y/Z, Rainbow and Shine) and a Chrome pen (Pen tab) that smooths your hand shake and draws a glass tube. Chrome on a layer still works from the gallery.

# Carundy m139 — 3D rotate + fold lines gone. (1) New 3D rotate for every text, shape and image: Rotate X and Rotate Y (-80 to 80 degrees, real perspective) in Style (next to Rotate), in Transform > Translate / Scale, and in the Paper curl panel (Rotate X / Rotate Y tabs, right after Direction). They turn the whole layer with all its effects, including the paper curl. Set both to 0 to go flat. (2) Paper curl: the dark lines along the fold are no longer visible. The tight contact shadows that drew them are removed (the soft shadow stays), and the free edge of the flap is anti-aliased. Everything else in the curl is unchanged.

# Carundy m138 — Paper curl rebuilt as real paper bending. The sheet itself now bends: the page lifts gradually into a smooth curve, its edges sweep round the curl, and a small silver tip turns back, like a real sheet of paper (no fold, no roll tube, no notches, no hairline at the fold). Roll now sets how far the tip turns back (low = gentle lift, high = tight scroll). Curve makes the curl conical, so the edges converge like a real curled sheet. Opposite adds the same curl at the opposite corner (off at 0). The soft gradient on the page is real shading from the bend. Edges no longer show a dark dotted fringe.

# Carundy m137 — Paper curl: truly curved. The fold is now a smooth bowed curve with a rounded roll and one continuous silver gradient (no line, no straight blocky edge, no flat triangle). New controls on the Paper curl panel: Curve (how much the fold bows), Opposite (a second curl on the opposite corner, off at 0 until you raise it), Width and Length (sheet size in px), and Size (A4 portrait, A4 landscape, Square, Swap). Paper curl now starts straight from FX with nothing selected. Direction snaps to 45 degree steps only within 3 degrees (was 7). The curl is cached, so dragging stays light on low-end phones.

# Carundy m136 — Paper curl layer (FX > Paper curl): the line on the fold is gone for real. This is the renderer used by the Paper curl layer; it no longer draws the roll tube, the bright highlight band or the dark crease at the fold. The fold is a clean, anti-aliased edge showing only the flap's soft gradient. Roll no longer changes the look. (The image Paper curl renderer was already fixed in m135.) Nothing else changed.

# Carundy m129 — Paper Curl: the photo now visibly rolls into the curl, squeezing and darkening toward the crest.

# Carundy m128 — Paper Curl: pink edge line removed, curl is now conical (thicker at one end) and the flap lifts at an angle so the page shows beneath it.

# Carundy m127 — Paper Curl: straighter fold (Curve bows less), flap can hang past the page edge instead of being cropped.

# Carundy m126 — Paper Curl: thinner roll, deeper layered shadow under the lifted paper (on page and background).

# Carundy m125 — Paper Curl self-intersection and depth-order repair

m125 changes the Paper Curl surface mapping itself, rather than only changing its lighting. The previous renderer measured the curl cross-section along the page's global axis even when the fold line was curved. That meant the cylinder did not stay perpendicular to the curved fold line, so its mouth and inner/outer branches could drift relative to one another.

Changes:
- Find the nearest point on the curved fold line and measure curl distance along its local normal.
- Map the reverse flap and cylinder from the same local fold frame, so the flap-to-cylinder material coordinate is continuous at the seam.
- Composite the two cylinder branches by depth: the outer/viewer-facing branch is in front; the inner branch only contributes through real transparency. The old renderer took the maximum alpha of both branches but always painted the outer branch's colour, which could create false coverage and a phantom overlapping sheet.
- Preserve the Roll control, Curve control, Curl Size, direction, back colour/silver, shadow and the Opposite option.
- Keep the rest of Carundy unchanged; service-worker cache bumped to `carundy-m125`.

Validation performed: JavaScript syntax checks, source-level continuity checks for the flap/cylinder seam and the cylinder's inner/outer branch meeting point, plus ZIP integrity. A live visual run inside the user's mobile browser is still required to confirm the final appearance on the same artwork and settings.

---

# Carundy m124 — Paper Curl seam-continuity repair

m124 targets the actual junction that produced the apparent extra fold. In the previous renderer, the reverse flap's normal began almost 90° away from the cylindrical section's normal at their shared boundary. This created a hard lighting/tangent break that looked like a second fold even when the roll radius was made constant.

Changes in this build:
- Preserve the Roll control and its intentional inward/outward curl-mouth movement.
- Make the reverse flap normal meet the cylinder at the same flat tangent at the mouth.
- Use one exact derivative of the bowed fold line for both flap and cylinder normals, instead of omitting the axis curvature on one surface.
- Keep only a subtle flap bow and restrained contact crease so the seam does not read as another fold.
- Preserve the m123 constant-radius and Curve geometry, all other effects, tools, assets and project data.
- Service-worker cache bumped to `carundy-m124`.

The geometry was also exercised in isolated raster tests with rectangle, ellipse, triangle and star silhouettes. These tests are useful regression checks, but the build should still be checked in the actual browser/device before treating it as fully verified.

---

m122 (Paper curl mouth stability fix)

m122: Reduced the excessive bow and edge pinching in the Paper curl fold line. The curl mouth now stays more evenly open across the page, with a gentler roll taper and less cross-width twist. This targets the inward-pushed/secondary-fold appearance at large Curl size, high Curve and diagonal directions. All other tools, artwork, layer data and project behaviour are unchanged. Cache bumped to m122.

# Carundy, build m123 (Paper curl single-axis correction)

m121: Paper curl now has a more pronounced bowed fold line and a tapered roll across its width. Reverse-flap lighting accounts for both fold curvature and curl cross-section, with a dimensional softbox highlight, tighter roll sheen and deeper contact crease. Image-facing artwork pixels remain unchanged. Service-worker cache bumped to m121.

m120: Paper curl reverse flap now has a continuous curved light response, a softer fold crease, a broad satin highlight and more natural silver/colour shading. Image-facing artwork remains unchanged. Service-worker cache bumped to m120 so the updated editor is installed.

m119: Paper curl flap has richer light: a soft dark crease beside the roll, a gentle bright sheen across the flap and a slight fall-off toward its free edge. The roll is a little smaller at every Roll setting, so a high Roll stays a neat curl instead of a fat tube. Nothing else changed.

m118 (Paper curl realism fix)

m118: Paper curl now folds like a real page. The roll no longer swallows the whole curl (at the default Roll it used up about 105% of the paper, so you only saw a fat tube). The flap now lies back over the page and shows the back of the paper (white, silver or your colour) with soft shading, and the fold edge is smooth instead of jagged. Roll still goes from a flat fold to a tight scroll. Nothing else changed.

m117: Torn edge is back in Paper curl (Torn edge, Tear size, Torn rim, new Rim colour) and tears the flap too. Direction is now 8 arrow buttons (sides and corners) with a Tilt slider for in-between angles, so every curl starts clean. The curled paper is kept inside the layer, so no white tip sticks out past the picture. The roll edge is smoothed (no dotted line). The bowed Curve and the white back are unchanged. Paper curl opens on the Direction tab.

m116: Paper curl is new. The paper now really rolls around a cylinder, so the front, the back of the flap and the roll each get their own light and shade, with a soft shadow on the page and on the surface under it. It curls from any direction (Direction slider snaps to up, down, left, right and the four corners). Sliders: Direction, Curl size, Roll (flat fold to a tight scroll), Curve (bows the fold so the page edge flows into the curl), Shading, Shadow, Back (White or Mirror, or any colour), Silver (silver back like a foil corner), Opposite (a second curl on the opposite side), Opacity. Torn edge was removed from Paper curl.

m108 (Paper curl 3D shading)

m108: Paper curl now has a real silver gradient on the flap, a bright highlight along the roll, and soft anti-aliased edges, so it no longer looks like a flat white cut-out.

m107: Paper curl fold is now a smooth curve, so the front paper flows into the roll and flap with no hard cut. Softer shading, white back.

m106: Paper curl keeps its silver curl but is rounder, tapers to a curved edge, bends the picture or text more into the roll (stronger perspective), and the back is plain white by default.

m104: Paper curl now rolls like a real page: the curl tapers to a point and its edge is curved, the roll is rounder, and the back of the paper is white by default (pick a Colour to change it).

m98: Paper is now Paper curl: a real corner curl that leaves the layer's picture, colour or texture untouched (works on images, shapes, text and smart objects). Sliders: Direction (which corner), Curl size, Curl, Shading, Shadow, Back colour (or Mirror to show the layer on the back), Opacity. Torn edge is an option inside it: Torn edge, Tear size, Torn rim. Grain now works on subjects and on the canvas background: select a layer and tap Grain to grain it, or tap Grain with nothing selected to grain the page background (it is saved with the project, and the same sliders apply). 3D edges has a Round edges slider (100 soft, 0 sharp).

m97: 3D edges on Chrome now use the same rainbow glass as the face (same light angle, bands, rainbow and tint), so edges flow with the shape. Gold edges use the same gold as the face until you pick an Edge colour.


m96: Chrome edges are now smooth and rounded on squares, triangles, circles, wide shapes, text and photos (no more picture-frame corners), and glass shapes get soft bent reflections inside like real glass. Photos keep their picture.
m91: Stripe glass rebuilt as true reeded glass (inverted refraction per rib, hairline inner seams, rainbow top-right only). Chrome is now prismatic glass chrome (white streaks, thin rainbow fringes). Gold follows a classic gold-text gradient with a horizon, no sparkles. Emboss makes a raised rim with a recessed centre (new Rim slider). 3D edges sides are shaded as real faces (plain, solid colour, Chrome or Gold). Frosted glass untouched.

m90: Stripe glass is now straight (Twist slider, default 0, brings the wave back), with round-bar shading, even highlights, Seams (inner lines) and Rainbow that only shows in the top-right (Rainbow area slider). Frosted glass keeps dark backgrounds dark; texture no longer adds whitish haze. 3D edges now matches the layer by default (its fill, Chrome, Gold, Emboss or photo); pick an Edge colour to override, tap Auto to go back.

m89: new FX 3D edges (edge colour, depth, rotate X/Y/Z, shade, opacity) for text, shapes and photos; it stacks with every other effect. The text editing bar was redrawn: Bold, Italic, Underline and Double line buttons light up when active, and one colour swatch opens the normal colour sheet (Ring, Square, Swatches, hex, eyedropper) for the selected letters. The bottom tabs have a little more space.

m88: new FX Gold (tone, depth, shine, bands, angle, sparkle, opacity) and Emboss (depth, height, detail, angle, opacity). Change Gold's Tone for rose gold or silver. Emboss height below zero presses the shape in; Detail adds relief from a photo. Gold replaces Chrome and the glass effects; Emboss stacks with anything. Gold shows in Reflection too.

m79: new FX Liquid glass and Chrome. Stripe glass has a Rainbow slider and a detailed tile picture. Frosted glass has Rainbow and Texture size.

m76: Light rays is now a lens flare (bright core, rainbow streaks, ring arcs, ghost lights) you can move anywhere with Move X and Move Y. New Neon and Light rays tile pictures.
m75: FX Neon (colour, size, strength, opacity) and Light rays (colour, length, rays, angle, opacity) now work on text, shapes and images.

m74: Long shadow length now goes up to the full page diagonal (about 1500 px on a 1080 page).

m73: FX Glow (colour, size, strength, opacity) and Long shadow (colour, length, angle, fade, opacity) now work on text, shapes and images.

m72: the 20 FX tile pictures are redrawn as detailed 2D scenes (potted plant, lily pond, lighthouse, glowing butterfly, neon peaks and more). Only the tile art changed.

m71: Transform now uses the same tabs and slider rows as Style and Crop. Move, Perspective and Mesh each have X, Y and Z (Rotate) sliders with − and + buttons.

m56: fill appears on lift, live strokes recorded, Pen, shape correction, photo mask for drawings.
m57: editable Pen points and handles, compact Pen strip.
m62: + button adds to a magic selection, Hide outline keeps your layer, lock and mask icons no longer move.
m63: Pen tool picker fits the side panel, Canvas buttons tidied into two rows.

Upload every file in this zip to the top level of your repository, replacing the old ones. No folders.
You can delete the old files `mj-bg.png`, `mj-new.png` and `flower.jpg`, which are no longer used.

The first open after an upload may show the old version. Open the page a second time.
Your saved projects stay.

Project file extension: set near the top of `index.html`, `const EXT='grb'`.
Fonts: check the licences of the fonts from your downloads before a public launch.
