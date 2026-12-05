'use strict';

// Keep these notes in sync with the visible cards. Status is a dated snapshot.
const projects = {
  'brave-saga': {
    title: 'Shin Sedai Robot Senki: Brave Saga',
    body: `<p>The local full-script build includes 8,167 translated blocks and cards across the prologue, main campaign, both Chapter 20 routes, epilogue, all 30 side stories, and eight additional conversations. It also includes 80 English chapter and side-story title cards.</p><p>Emulator checks reached Chapter 1 from a cold boot and sampled late-game scenes, including a four-pause dialogue and the last Dagwon conversation. Reapplying the BPS reproduced the test image. Full playthroughs and save/load testing are pending.</p>`,
    links: [['Project & progress', 'https://github.com/mlastes1987/brave-saga-psx']],
    checked: 'December 5, 2026'
  },
  'brave-saga-ii': {
    title: 'Brave Saga II',
    body: `<p>The private v0.1 playtest covers both discs. It includes five English opening crawl cards, 2,458 dialogue blocks from the prologue, tutorial, and selected Chapter 1–3 events, all 12 chapter title cards, and the Gaigar Claw weapon label.</p><p>Both discs passed emulator boot checks. PCSX-Redux checks covered the opening, the tutorial weapon menu, and selected Chapter 2 and 3 scenes. Normal chapter transitions, populated saves, disc swaps, and original hardware still need testing.</p>`,
    links: [['Project progress', 'https://github.com/mlastes1987/brave-saga-psx#brave-saga-ii']],
    checked: 'December 5, 2026'
  },
  'ridegear-guybrave': {
    title: 'Ridegear Guybrave',
    body: `<p>English drafts cover 1,898 entries, including main story and town dialogue, menus, and equipment labels. The pilot uses the Lil’ Manster dialogue font with variable-width spacing for 30 English entries.</p><p>Emulator checks verified training, selected Memory Card prompts, and Colosseum screens. The revised local test fixes a loading-screen hang and reaches the briefing room in DuckStation. Full-script insertion is pending.</p>`,
    links: [['Project progress', 'https://github.com/mlastes1987/ridegear-guybrave-psx']],
    checked: 'December 5, 2026'
  },
  odysselya: {
    title: 'Shinseiki Odysselya',
    body: `<p>The v0.91 public release fixes garbled window borders after saving to the third slot and polishes 19 dialogue entries. The patch includes the English opening, all 5,301 extracted dialogue entries, translated menus, and updated battle cries.</p><p>The v0.91 ZIP includes the BPS patch, complete walkthrough, and labeled 550 BC world map. Apply the patch to a clean, unheadered Japanese copy of Shinseiki Odysselya.</p><p>Press Select+B during free movement to open Assist and adjust random encounters, battle EXP, or gold. Later chapters still need broader playtesting, and some title, chapter, and credits graphics remain in Japanese. The gallery shows development captures. The translation was made with extensive AI assistance, and playtesting feedback is welcome.</p>`,
    links: [
      ['v0.91 release & download', 'https://github.com/mlastes1987/odysselya-eng/releases/tag/v0.91'],
      ['Full walkthrough PDF', 'https://github.com/mlastes1987/odysselya-eng/releases/download/v0.9/Shinseiki-Odysselya-English-Walkthrough.pdf'],
      ['Project page', 'https://github.com/mlastes1987/odysselya-eng'],
      ['Community', 'https://discord.gg/DwR2jxj5b']
    ],
    checked: 'December 5, 2026'
  },
  srw: { title: 'Super Robot Wars HD', body: `<p>English translation of Super Robot Taisen HD / Super Robot Wars HD, including story and battle dialogue, menus, unit information, and artwork.</p><h3>Current playtest builds</h3><ul><li><strong>PS3:</strong> 0.1.19-preview for Japanese NPJB00514 in RPCS3, with a Windows patcher.</li><li><strong>PS Vita:</strong> 0.1.20-vita-preview for PCSG00260, packaged as a rePatch overlay.</li></ul><p>The latest previews reflow the stage-clear save prompt and Part 2 unlock messages. Team assembly now shows Select Team Members, and a shorter intermission line fits larger episode and turn counts. Names use Zeta Gundam, Waverider Crash, and Pikadron. The earlier story and unit dialogue review revised 4,134 entries.</p><p>Automated text and package checks passed, and both emulator installs matched their manifests. The revised scenes still need an in-game pass, and Vita hardware testing is pending. Ask about build availability on Discord. The gallery shows PS3 / RPCS3 captures.</p>`, links: [['Project & guides','https://github.com/mlastes1987/SRTHD-En'],['Get test builds','https://discord.gg/DwR2jxj5b'],['Report a bug','https://github.com/mlastes1987/SRTHD-En/issues']], checked: 'December 5, 2026' },
  emerald: { title: 'Emerald Earth Fire', body: `<p>A Pokémon Emerald decompilation ROM hack based on RHH’s <strong>pokeemerald-expansion 1.17.0</strong>.</p><p>The source builds the two-region adventure. After the Hoenn League, players can travel from Lilycove to Vermilion, receive a Kanto starter, earn a separate set of badges, and visit the Sevii Islands.</p><p>The v0.4-beta build adds a red-sky Rayquaza title screen and fixes regional progression and save handling. Birch offers Sprigatito, Chimchar, or Sobble. A new game starts with 35,000 Pokédollars and supplies in the bedroom PC. DexNav becomes available after receiving the Pokédex. The integration check passed 5,177 headless tests, and a separate emulator check verified the title animation and transition to the main menu. A full Hoenn-to-Kanto playthrough is still pending. The public repository provides source and build instructions.</p><p>The December 2 playtest rebalances early Hoenn encounters through the first Slateport visit. Most opponents keep their original levels, with difficulty adjusted through moves, held items, and team composition. Both Rock Gyms have updated teams, and Roxanne and Brock explain that TM39 is reusable.</p><p>After clearing both Leagues, inspect the Network Machine at the One Island Pokémon Center for the opening clue in Sevii Concord. Later island chapters are planned. The project guide explains how to apply the playtest BPS patch.</p><p>Credit to RHH, pokeemerald-expansion contributors, and pret’s Pokémon Emerald decompilation.</p>`, links: [['Playtest & patch guide','https://github.com/mlastes1987/EmeraldEarthFire#december-2-2026-playtest'],['Project source','https://github.com/mlastes1987/EmeraldEarthFire'],['v0.4-beta changelog','https://github.com/mlastes1987/EmeraldEarthFire/blob/master/docs/changelogs/earth-fire-v0.4-beta.md'],['Upstream engine','https://github.com/rh-hideout/pokeemerald-expansion']], checked: 'December 3, 2026' },
  'odysselya-ii': {
    title: 'Shinseiki Odysselya II',
    body: `<p>English translation in progress for the Super Famicom sequel.</p><p>The December 4 internal playtest has English for all 6,758 indexed entries. It improves name spacing in battle, Status, and save and load screens. Chest messages display punctuation after the item name. Magic victory captions show complete English lines when a school is learned or levels up. All 23 automated checks passed, and the opening was tested through the Sparta exit. Later scenes still need a normal playthrough.</p><p>The gallery shows earlier captures of the Sparta dialogue and field menus. The shared project repository tracks both games, and the sequel patch is forthcoming.</p>`,
    links: [['Shared project page', 'https://github.com/mlastes1987/odysselya-eng#project-status']],
    checked: 'December 5, 2026'
  },
  unitron: {
    title: 'Kikou Seiki Unitron',
    body: `<p>English fan translation in development for the Neo Geo Pocket Color RPG. The preview uses a proportional font adapted from the Shinseiki Odysselya translation.</p><p>The latest local preview covers the main story through Yggdrasil’s core and the Agastia sequence, plus the Albaris Palace visits, Faina’s 50-question quiz, and related town and merchant scenes. The December 3 preview expands optional town conversations with Arkis, Sayaka, Sirius, and Lanza. It also translates more battle and equipment text, partner and Erel support calls, Arena entry and rewards, Link Mode menus and trades, and all 17 main-menu Help pages. The latest headless menu and opening-battle checks passed. The new town scenes still need a playthrough.</p><p>The public repository has IPS patch build instructions. The gallery shows earlier preview captures.</p>`,
    links: [['Project & build instructions', 'https://github.com/mlastes1987/unitron']],
    checked: 'December 3, 2026'
  }
};
const galleries = {
  'brave-saga': {
    title: 'Shin Sedai Robot Senki: Brave Saga',
    pixel: true,
    shots: [
      ['brave-saga-english-opening.png', 'Two English lines in the opening crawl, captured during the font test in PCSX-Redux.'],
      ['brave-saga-title.png', 'The original Japanese PlayStation title screen.'],
      ['brave-saga-chapter-4-carla.png', 'Carla reports that Gust has gone down to Earth in Chapter 4.'],
      ['brave-saga-chapter-5-rooftop.png', 'Baan asks Shunpei about his classmates in Chapter 5.'],
      ['brave-saga-chapter-2-title-card.png', 'The English Chapter 2 title card reads “A Brave’s Mission.”']
    ]
  },
  'brave-saga-ii': {
    title: 'Brave Saga II',
    pixel: true,
    shots: [
      ['brave-saga-ii-chapter-2.png', 'Chirico speaks in English during a Chapter 2 scene.'],
      ['brave-saga-ii-chapter-3.png', 'Flash speaks in English during a Chapter 3 scene.'],
      ['brave-saga-ii-gaigar-claw.png', 'The tutorial weapon menu shows Gaigar Claw in English.']
    ]
  },
  'ridegear-guybrave': {
    title: 'Ridegear Guybrave',
    pixel: true,
    shots: [
      ['ridegear-guybrave-training.png', 'Variable-width English dialogue in the opening training scene.'],
      ['ridegear-guybrave-colosseum.png', 'An English description of Ken’s Ridegear in the Colosseum.']
    ]
  },
  unitron: {
    title: 'Kikou Seiki Unitron',
    pixel: true,
    shots: [
      ['unitron-menu.png', 'The translated main menu.'],
      ['unitron-prologue.png', 'English text in the scrolling prologue.'],
      ['unitron-battle.png', 'The translated battle command menu and prompt.']
    ]
  },
  odysselya: { title:'Shinseiki Odysselya',pixel:true,shots:[['odysselya-dialogue.png','Koror and Kyle in the sanctuary. English dialogue from a work-in-progress SNES build.'],['odysselya-battle.png','English battle dialogue against a moonlit backdrop. Work in progress.'],['odysselya-exploration.png','Exploring a snowy landscape in the development build.'],['odysselya-equipment.png','English equipment and party menus. Layout and text remain subject to polish.']] },
  srw: { title:'Super Robot Wars HD',pixel:false,shots:[['srw-prelude.png','Translated prelude. Authentic PS3 / RPCS3 capture, not a Vita screenshot.'],['srw-title-screen.png','English logo and faithful menu artwork. PS3 / RPCS3 capture approved November 4, 2026.'],['srw-episode-briefing.png','Episode title and English briefing. PS3 / RPCS3 development capture.']] },
  'odysselya-ii': {
    title: 'Shinseiki Odysselya II',
    pixel: true,
    shots: [
      ['odysselya-ii-sparta.png', 'Erg’s town-exit dialogue in Sparta, captured in the November 16 development build.'],
      ['odysselya-ii-party.png', 'The party overview with English field menu tabs, character names, and the Gold label.'],
      ['odysselya-ii-items.png', 'The item menu with English Use, Move, Discard, and Sort commands. Item names are still in Japanese.'],
      ['odysselya-ii-opening.png', 'The opening date caption, “509 BC,” in the Super Famicom preview.'],
      ['odysselya-ii-title.png', 'Original Shinseiki Odysselya II title logo during the opening.']
    ]
  }
};
const filters=document.querySelector('.filters');
filters.hidden=false;
filters.addEventListener('click',event=>{
  const button=event.target.closest('[data-filter]'); if(!button)return;
  filters.querySelectorAll('button').forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected));});
  let visible=0;
  document.querySelectorAll('.project').forEach(project=>{const matches=button.dataset.filter==='all'||project.dataset.category===button.dataset.filter;project.hidden=!matches;if(matches)visible++;});
  document.querySelector('.project-count').textContent=`${visible} ${visible===1?'project':'projects'} in the collection`;
});
const galleryDialog=document.querySelector('#gallery-dialog');
const notesDialog=document.querySelector('#notes-dialog');
let activeGallery,shotIndex=0,lastTrigger;
function renderShot(){
  galleryDialog.querySelector('.gallery-controls').hidden = galleries[activeGallery].shots.length === 1;
  const gallery=galleries[activeGallery];const [file,caption]=gallery.shots[shotIndex];const img=document.querySelector('#gallery-image');
  img.src=`assets/screenshots/${file}`;img.alt=caption;img.classList.toggle('pixel',gallery.pixel);
  document.querySelector('#gallery-title').textContent=gallery.title;
  document.querySelector('#gallery-caption').textContent=caption;
  document.querySelector('#gallery-position').textContent=`${shotIndex+1} / ${gallery.shots.length}`;
}
function changeShot(direction){shotIndex=(shotIndex+direction+galleries[activeGallery].shots.length)%galleries[activeGallery].shots.length;renderShot();}
document.querySelectorAll('.gallery-trigger').forEach(button=>button.addEventListener('click',()=>{activeGallery=button.dataset.gallery;shotIndex=Number(button.dataset.index||0);lastTrigger=button;renderShot();galleryDialog.showModal();}));
document.querySelector('#gallery-prev').addEventListener('click',()=>changeShot(-1));
document.querySelector('#gallery-next').addEventListener('click',()=>changeShot(1));
galleryDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();changeShot(-1);}if(event.key==='ArrowRight'){event.preventDefault();changeShot(1);}});
document.querySelectorAll('.details-trigger').forEach(button=>button.addEventListener('click',()=>{
  const project=projects[button.dataset.project];lastTrigger=button;
  document.querySelector('#notes-content').innerHTML=`<h2 id="notes-title">${project.title}</h2>${project.body}<div class="note-links">${project.links.map(([label,url])=>`<a href="${url}">${label} ↗</a>`).join('')}</div><p class="note-date">Status checked ${project.checked ?? 'November 30, 2026'}</p>`;
  notesDialog.showModal();
}));
for(const dialog of [galleryDialog,notesDialog]){
  dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{const bounds=dialog.getBoundingClientRect();if(event.target===dialog&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom))dialog.close();});
  dialog.addEventListener('close',()=>lastTrigger?.focus());
}
