'use strict';

// Keep these notes in sync with the visible cards. Status is a dated snapshot.
const projects = {
  'ridegear-guybrave': {
    title: 'Ridegear Guybrave',
    body: `<p>The internal test build includes all 75 drafted batches. It has English text for 5,719 message IDs across the story and game modes, including optional town dialogue, plus 340 message IDs for shops and the lab. It also includes 483 menu and equipment labels and 14 entries on the warning and preview screens. Dialogue uses variable-width lettering from the Lil’ Manster font.</p><p>Headless checks in DuckStation reached Colossus Town, completed a Colosseum match, and confirmed that an item purchase deducted the correct amount. PCSX-Redux also reached town after training. Later chapters, other shop types, and the preview sequence still need in-game testing.</p><p>The December 14 internal build adds 881 pilot chatter entries across 16 Gear model dialogue tables. DuckStation showed English chatter in Brave versus Harpy and Cyclope versus Edge, including the inserted weapon name. Alternate and enemy models passed static checks and still need broader in-game testing.</p>`,
    links: [['Project progress', 'https://github.com/mlastes1987/ridegear-guybrave-psx']],
    checked: 'December 17, 2026'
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
  srw: { title: 'Super Robot Wars HD', body: `<p>English translation of Super Robot Taisen HD / Super Robot Wars HD, including story and battle dialogue, menus, unit information, and artwork.</p><h3>v0.89 public release</h3><ul><li><strong>PS3 / RPCS3:</strong> Windows patcher for the Japanese NPJB00514 release.</li><li><strong>PS Vita / Vita3K:</strong> Python patcher for PCSG00260 v1.00 that generates a rePatch overlay.</li></ul><p>Version 0.89 standardizes New Super Alloy Z, revises a Zeong battle line, and fixes six battle-log messages. The Vita version adds English Upload, Download, Destroyed Units, and Spirit Command Target banners.</p><p>Both packages passed automated checks. Thanks to scoutsception for extensive Vita playtesting. The PS3 version still needs broader in-game testing, and Vita hardware compatibility is unverified.</p>`, links: [['v0.89 release & download','https://github.com/mlastes1987/SRTHD-En/releases/tag/v0.89'],['Project & installation guides','https://github.com/mlastes1987/SRTHD-En'],['Report a bug','https://github.com/mlastes1987/SRTHD-En/issues']], checked: 'December 9, 2026' },
  emerald: { title: 'Emerald Earth Fire', body: `<p>A Pokémon Emerald decompilation ROM hack based on RHH’s <strong>pokeemerald-expansion 1.17.0</strong>.</p><p>The source builds the two-region adventure. After the Hoenn League, players can travel from Lilycove to Vermilion, receive a Kanto starter, earn a separate set of badges, and visit the Sevii Islands.</p><p>The v0.4-beta build adds a red-sky Rayquaza title screen and fixes regional progression and save handling. Birch offers Sprigatito, Chimchar, or Sobble. A new game starts with 35,000 Pokédollars and supplies in the bedroom PC. DexNav becomes available after receiving the Pokédex. The integration check passed 5,177 headless tests, and a separate emulator check verified the title animation and transition to the main menu. A full Hoenn-to-Kanto playthrough is still pending. The public repository provides source and build instructions.</p><p>The December 2 playtest rebalances early Hoenn encounters through the first Slateport visit. Most opponents keep their original levels, with difficulty adjusted through moves, held items, and team composition. Both Rock Gyms have updated teams, and Roxanne and Brock explain that TM39 is reusable.</p><p>After clearing both Leagues, inspect the Network Machine at the One Island Pokémon Center for the opening clue in Sevii Concord. Later island chapters are planned. The project guide explains how to apply the playtest BPS patch.</p><p>Credit to RHH, pokeemerald-expansion contributors, and pret’s Pokémon Emerald decompilation.</p>`, links: [['Playtest & patch guide','https://github.com/mlastes1987/EmeraldEarthFire#december-2-2026-playtest'],['Project source','https://github.com/mlastes1987/EmeraldEarthFire'],['v0.4-beta changelog','https://github.com/mlastes1987/EmeraldEarthFire/blob/master/docs/changelogs/earth-fire-v0.4-beta.md'],['Upstream engine','https://github.com/rh-hideout/pokeemerald-expansion']], checked: 'December 3, 2026' },
  'odysselya-ii': {
    title: 'Shinseiki Odysselya II',
    body: `<p>English translation in progress for the Super Famicom sequel.</p><p>The December 4 internal playtest has English for all 6,758 indexed entries. It improves name spacing in battle, Status, and save and load screens. Chest messages display punctuation after the item name. Magic victory captions show complete English lines when a school is learned or levels up. All 23 automated checks passed, and the opening was tested through the Sparta exit. Later scenes still need a normal playthrough.</p><p>The gallery shows earlier captures of the Sparta dialogue and field menus. The shared project repository tracks both games, and the sequel patch is forthcoming.</p>`,
    links: [['Shared project page', 'https://github.com/mlastes1987/odysselya-eng#project-status']],
    checked: 'December 5, 2026'
  },
  'startling-odyssey': {
    title: 'Startling Odyssey',
    body: `<p>English fan translation for PC Engine CD. The working script has 2,718 draft entries across 908 numbered batches, from Alicia through the Seafloor Tower. The latest drafts cover the Water Amulet, the tower guardian, and the Ice Blade.</p><p>The private playable preview covers 14 opening dialogue entries. Beetle PCE checks verified the Lil’ Manster proportional lettering. The gallery shows the opening preview and earlier text tests from the project repository.</p>`,
    links: [['Project progress & tools', 'https://github.com/mlastes1987/startling-odyssey-eng'], ['Published changelog', 'https://github.com/mlastes1987/startling-odyssey-eng/blob/main/CHANGELOG.md']],
    checked: 'December 17, 2026'
  }
};
const galleries = {
  'ridegear-guybrave': {
    title: 'Ridegear Guybrave',
    pixel: true,
    shots: [
      ['ridegear-guybrave-english-lab-briefing.png', 'English dialogue during the lab briefing after training.'],
      ['ridegear-guybrave-english-options.png', 'English options for sound, Friendly Fire, and camera settings.'],
      ['ridegear-guybrave-english-colosseum-selection.png', 'The English Gear selection screen in the Colosseum.'],
      ['ridegear-guybrave-english-item-shop.png', 'The item shop confirms the purchase with 400 meck remaining.']
    ]
  },
  'startling-odyssey': {
    title: 'Startling Odyssey',
    pixel: true,
    shots: [
      ['startling-odyssey-lil-manster-greeting.png', 'Buke greets Saria in Alicia in the proportional-font preview.'],
      ['startling-odyssey-lil-manster-sophia.png', 'Buke tells Leon that Sophia is due home.'],
      ['startling-odyssey-lil-manster-earthquakes.png', 'Leon talks about the earthquakes and sets out to see the Elder.'],
      ['startling-odyssey-alicia-saria.png', 'Buke greets Saria in the earlier opening text test.'],
      ['startling-odyssey-alicia-leon.png', 'An early English test of Leon’s dialogue in Alicia.'],
      ['startling-odyssey-alicia-earthquakes.png', 'Leon talks about the earthquakes in the earlier opening test.']
    ]
  },
  odysselya: { title:'Shinseiki Odysselya',pixel:true,shots:[['odysselya-dialogue.png','Koror and Kyle in the sanctuary. English dialogue from a work-in-progress SNES build.'],['odysselya-battle.png','English battle dialogue against a moonlit backdrop. Work in progress.'],['odysselya-exploration.png','Exploring a snowy landscape in the development build.'],['odysselya-equipment.png','English equipment and party menus. Layout and text remain subject to polish.']] },
  srw: { title:'Super Robot Wars HD',pixel:false,shots:[['srw-prelude.png','English prelude narration as Gilgilgan takes control of the Super Robots.'],['srw-title-screen.png','English logo and faithful menu artwork. PS3 / RPCS3 capture approved November 4, 2026.'],['srw-episode-briefing.png','Episode 1, “Sortie! Super Robot,” and its English mission briefing.']] },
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
