migrate((app) => {
 const dates = [{ name: 'created', type: 'autodate', onCreate: true, onUpdate: false }, { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true }];
 const text = (name, required = false) => ({ name, type: 'text', required, max: 20000 });
 const make = (name, fields) => {
  try { return app.findCollectionByNameOrId(name); } catch (_) {
   const c = new Collection({ name, type: 'base', listRule: '', viewRule: '', createRule: null, updateRule: null, deleteRule: null, fields: fields.concat(dates) }); app.save(c); return c;
  }
 };
 const seasons = make('seasons', [text('title', true), { name: 'current', type: 'bool' }, text('recruitment'), text('commitments'), text('application_url'), text('package_url')]);
 const seasonRel = { name: 'season', type: 'relation', collectionId: seasons.id, maxSelect: 1 };
 const rockets = make('rockets', [text('name', true), text('slug', true), seasonRel, text('status'), text('summary'), text('body'), text('image'), text('image_note'), { name: 'order', type: 'number' }, text('figures'), { name: 'telemetry', type: 'json' }, text('video_url')]);
 make('team_members', [text('name', true), text('role'), text('department'), seasonRel, text('bio'), text('image')]);
 const posts = make('posts', [text('title', true), text('slug', true), text('category'), { name: 'date', type: 'date' }, text('summary'), text('body'), text('image'), { name: 'rocket', type: 'relation', collectionId: rockets.id, maxSelect: 1 }, seasonRel, { name: 'event_date', type: 'date' }, { name: 'published', type: 'bool' }]);
 posts.listRule = 'published = true'; posts.viewRule = 'published = true'; app.save(posts);
 make('sponsors', [text('name', true), text('logo'), text('url'), text('tier')]);
 let inquiries;
 try { inquiries = app.findCollectionByNameOrId('inquiries'); } catch (_) {
 inquiries = new Collection({ name: 'inquiries', type: 'base', listRule: null, viewRule: null, createRule: '', updateRule: null, deleteRule: null, fields: [text('name', true), { name: 'email', type: 'email', required: true }, text('organization'), { name: 'interest', type: 'select', required: true, maxSelect: 1, values: ['Funding', 'Materials or fabrication', 'Mentorship', 'School workshop', 'Joining TFRA', 'General inquiry'] }, text('message', true), { name: 'consent', type: 'bool', required: true }].concat(dates) }); app.save(inquiries);
 }
 const seed = (collection, key, data) => { const id = $security.sha256(collection.name + ':' + key).substring(0,15); try { app.findRecordById(collection, id); } catch (_) { const r = new Record(collection); r.id = id; Object.keys(data).forEach(k => r.set(k, data[k])); app.save(r); } return id; };
 const season = seed(seasons, '2026-27', { title: '2026–27', current: true, recruitment: 'Application status will be announced here. Contact the team to register your interest.', commitments: 'Meeting times, eligibility and weekly commitments are awaiting confirmation from TFRA.' });
 seed(seasons, '2025-26', { title: '2025–26', current: false });
 const launch = 'https://images.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/24e6957b-894d-4327-a5f7-ccb02510c592.png';
 const build = 'https://images.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/5d7e66d1-c030-4538-a706-862d11d91d59.png';
 [
 { name: 'Skyfall', slug: 'skyfall', season, status: 'In development', summary: 'Our next chapter. A student-built rocket for the 2026–27 season.', body: 'Skyfall is TFRA’s current-season project. Follow the work from design and fabrication through integration, testing and flight readiness.\n\nDated milestones and build updates will appear here when published by the team.', image: build },
 { name: 'Goldeneye', slug: 'goldeneye', status: 'Flown', summary: 'The latest completed flight. Built by students. Designed to bring the data home.', body: 'Goldeneye’s Launch Canada flight is the starting point for this report. The team’s student-built data acquisition system is part of its engineering story.\n\nThe launch date, verified flight figures, recovery account and flight gallery are awaiting the original team records. No estimated performance figures are presented as measured results.', image: launch },
 { name: 'Spectre', slug: 'spectre', status: 'Flown · 2025', summary: 'TFRA’s 2025 Launch Canada flight and recovery.', body: 'Spectre represents TFRA’s 2025 Launch Canada flight and recovery. This archive will bring the build, launch and recovery together with original photographs and related coverage.\n\nDetailed flight records and the season designation are awaiting confirmation.', image: launch },
 { name: 'Stallion', slug: 'stallion', status: 'Archive', summary: 'An earlier chapter in the association’s engineering journey.', body: 'A retrospective of Stallion’s build, launches and the lessons carried into later seasons. Original records, launch dates and student reflections have not yet been supplied.', image: build },
 { name: 'Vanguard', slug: 'vanguard', status: 'Archive', summary: 'Preserving the work that came before.', body: 'Vanguard has a permanent place in TFRA’s project archive. This page is ready for available project records, photographs and the story of the students who built it.', image: build },
 ].forEach((r, i) => seed(rockets, r.slug, Object.assign(r, { order: i, image_note: 'Illustrative AI-generated photograph. Original TFRA photography pending.' })));
}, (app) => {
 ['inquiries', 'posts', 'team_members', 'sponsors', 'rockets', 'seasons'].forEach(name => { const c = app.findCollectionByNameOrId(name); app.delete(c); });
});
