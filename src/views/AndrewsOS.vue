<template>
  <div class="os-root" :class="[`mode-${mode}`, { 'is-immersive': mode === 'immersive' }]">
    <BootSequence v-if="showBoot" @complete="finishBoot" />

    <div v-else class="os-environment">
    <div class="os-grain" aria-hidden="true" />
    <div class="os-scroll-progress" :style="{ transform: `scaleX(${scrollProgress})` }" />

    <header class="system-bar">
      <button class="brand-lockup" type="button" aria-label="Return to desktop" @click="returnToDesktop">
        <span class="brand-mark">A<span>.</span></span>
        <span class="brand-copy"><strong>ANDREW.OS</strong><small>PERSONAL CREATIVE ENVIRONMENT</small></span>
      </button>
      <div class="system-nav">
        <button class="nav-search" type="button" @click="commandOpen = true"><Search :size="14" /><span>SEARCH ANYTHING</span><kbd>{{ commandShortcut }}</kbd></button>
        <span class="bar-divider" />
        <span class="system-online"><i /> SYSTEM ONLINE</span>
        <span class="bar-divider desktop-only" />
        <button class="clock-button desktop-only" type="button" :title="`Change to ${clockFormat === '24' ? '12' : '24'} hour time`" @click="toggleClockFormat">
          <strong>{{ liveTime }}</strong><small>{{ liveDate }}</small>
        </button>
        <button class="icon-control" type="button" :aria-label="soundEnabled ? 'Mute interface sound' : 'Enable interface sound'" :title="soundEnabled ? 'Mute interface sound' : 'Enable interface sound'" @click="toggleSound">
          <Volume2 v-if="soundEnabled" :size="15" /><VolumeX v-else :size="15" />
        </button>
        <button class="icon-control theme-trigger" type="button" aria-label="Open theme settings" title="Theme settings" @click="openApp('settings')"><SlidersHorizontal :size="15" /></button>
      </div>
    </header>

    <main class="desktop-workspace">
      <section class="hero-shell" aria-labelledby="hero-title">
        <div class="hero-copy">
          <div class="hero-kicker"><span class="live-dot" /> INDEPENDENT CREATIVE SYSTEM <span class="hero-index">NG / 001</span></div>
          <h1 id="hero-title">I DESIGN<span>.</span><br>I BUILD<span>.</span><br><em>I CREATE.</em></h1>
          <p class="brand-statement">I DESIGN WHAT PEOPLE SEE. <span>I BUILD WHAT PEOPLE USE.</span></p>
          <div class="hero-subline">
            <p class="role-title">Creative Developer<br><span>& Digital Designer</span></p>
            <span class="subline-rule" />
            <p class="hero-description">I combine visual design, digital marketing and modern web development to create digital experiences that are both visually engaging and technically solid.</p>
          </div>
          <div class="hero-actions">
            <button type="button" class="button-primary magnetic-button" @pointermove="magnet" @pointerleave="resetMagnet" @click="openApp('projects')">
              EXPLORE MY WORLD <ArrowUpRight :size="15" />
            </button>
            <button type="button" class="button-secondary magnetic-button" @pointermove="magnet" @pointerleave="resetMagnet" @click="openApp('contact')">
              LET'S TALK <MoveUpRight :size="14" />
            </button>
            <span class="availability"><i /> {{ profile.availability }}</span>
          </div>
        </div>

        <aside class="hero-art">
          <div class="art-corner art-corner-top" /><div class="art-corner art-corner-bottom" />
          <div class="art-meta"><span>FIG. 001 — SELF PORTRAIT</span><span>CREATIVE / TECHNICAL</span></div>
          <img v-if="portraitMode === 'photo' && profile.photoSrc" class="portrait-image" :src="profile.photoSrc" :alt="`${profile.name} portrait`">
          <div v-else-if="portraitMode === 'avatar'" class="avatar-art" aria-label="Abstract illustrated avatar">
            <div class="avatar-orbit orbit-one" /><div class="avatar-orbit orbit-two" />
            <div class="avatar-aura" />
            <div class="avatar-head"><div class="avatar-hair" /><div class="avatar-ear ear-left" /><div class="avatar-ear ear-right" /><div class="avatar-face"><i class="eye eye-left" /><i class="eye eye-right" /><span class="avatar-nose" /><span class="avatar-mouth" /></div><div class="avatar-neck" /><div class="avatar-shoulders" /></div>
            <span class="avatar-label">A / IKPA</span>
            <span class="avatar-coordinate">06°27' N<br>03°24' E</span>
            <span class="avatar-crosshair">+</span>
          </div>
          <div v-else class="portrait-placeholder">
            <span class="portrait-frame"><ImagePlus :size="25" /></span>
            <strong>YOUR PORTRAIT GOES HERE</strong>
            <span>Add a real photograph in <code>src/data/profile.js</code>.</span>
          </div>
          <div class="art-footer">
            <div><span class="art-footer-label">DESIGNING INTERFACES.</span><span>BUILDING EXPERIENCES.</span></div>
            <div class="portrait-switch" role="group" aria-label="Portrait presentation">
              <button type="button" :class="{ active: portraitMode === 'avatar' }" @click="portraitMode = 'avatar'">AVATAR</button>
              <button type="button" :class="{ active: portraitMode === 'photo' }" @click="portraitMode = 'photo'">PHOTO</button>
            </div>
          </div>
        </aside>

        <div class="hero-footnote"><span>01 — 03</span><span>SCROLL TO EXPLORE</span><ArrowDown :size="14" class="scroll-arrow" /><span>MADE IN NIGERIA</span></div>
      </section>

      <section class="desktop-lower">
        <div class="workflow-panel">
          <div class="lower-heading"><span>ONE IDEA. FULL STACK.</span><span>DESIGN → DEPLOYMENT</span></div>
          <div class="workflow-steps"><span>DESIGN</span><ArrowRight :size="12" /><span>INTERACTION</span><ArrowRight :size="12" /><span>CODE</span><ArrowRight :size="12" /><span>DATABASE</span><ArrowRight :size="12" /><span>DEPLOY</span></div>
        </div>
        <div class="quick-apps">
          <span class="quick-label">OPEN A MODULE</span>
          <button v-for="app in quickApps" :key="app.id" type="button" class="quick-app" @click="openApp(app.id)">
            <component :is="app.icon" :size="15" /><span>{{ app.label }}</span><ArrowUpRight :size="11" class="quick-arrow" />
          </button>
        </div>
      </section>
    </main>

    <nav class="app-dock" aria-label="Applications">
      <span class="dock-side-label">MODULES</span>
      <button v-for="app in apps" :key="app.id" type="button" class="dock-app" :class="{ active: isAppOpen(app.id) }" :aria-label="`Open ${app.label}`" :title="app.label" @click="openApp(app.id)">
        <component :is="app.icon" :size="17" :stroke-width="1.7" />
        <span>{{ app.label }}</span>
        <i v-if="isAppOpen(app.id)" class="dock-indicator" />
      </button>
      <span class="dock-divider" />
      <button class="dock-command" type="button" aria-label="Open command palette" title="Command palette" @click="commandOpen = true"><Command :size="16" /><span>{{ commandShortcut }}</span></button>
    </nav>

    <nav class="mobile-nav" aria-label="Mobile applications">
      <button v-for="app in mobileApps" :key="app.id" type="button" :class="{ active: isAppOpen(app.id) }" :aria-label="`Open ${app.label}`" @click="openApp(app.id)">
        <component :is="app.icon" :size="19" /><span>{{ app.label }}</span>
      </button>
      <button type="button" aria-label="More applications" @click="commandOpen = true"><Command :size="19" /><span>More</span></button>
    </nav>

    <ApplicationWindow
      v-for="item in openWindows.filter((entry) => !entry.minimized)"
      :key="item.instanceId"
      :title="getApp(item.appId)?.label || item.appId"
      :x="item.x"
      :y="item.y"
      :width="item.width"
      :height="item.height"
      :z-index="item.zIndex"
      :maximized="item.maximized"
      :mobile="isMobile"
      @focus="focusWindow(item.instanceId)"
      @move="moveWindow(item.instanceId, $event)"
      @minimize="minimizeWindow(item.instanceId)"
      @maximize="maximizeWindow(item.instanceId)"
      @close="closeWindow(item.instanceId)"
    >
      <div v-if="item.appId === 'about'" class="window-content about-app">
        <div class="content-eyebrow">01 / PERSONAL IDENTITY</div>
        <h2 class="content-title">A designer who decided<br><em>to learn how things work.</em></h2>
        <div class="about-layout">
          <div class="about-copy">
            <p>I'm Andrew — a digital marketer, creative designer and developer in the making.</p>
            <p>My professional background started in design and hospitality marketing, where I've worked on everything from promotional campaigns and brand materials to digital communications and guest-facing experiences.</p>
            <p>Over time, I became increasingly interested in what happens beyond the design file.</p>
            <p>I wanted to understand how interfaces are built, how APIs communicate, how databases work and how an idea becomes a real product.</p>
            <p>That curiosity led me into web development.</p>
            <p>Today, I bring both sides together: the visual thinking of a designer and the problem-solving mindset of a developer.</p>
          </div>
          <aside class="identity-card"><span>FIELD NOTES / 001</span><div class="identity-initial">A<span>.</span></div><strong>Andrew Ikpa</strong><small>Creative Developer<br>Digital Designer<br>Digital Marketer</small><span class="identity-location"><MapPin :size="12" /> NIGERIA</span></aside>
        </div>
        <div class="signature-progression"><span>I STARTED WITH DESIGN.</span><ArrowDown :size="15" /><span>THEN I WANTED TO UNDERSTAND WHAT HAPPENS BEHIND THE SCREEN.</span><ArrowDown :size="15" /><span>SO I LEARNED TO BUILD.</span><ArrowDown :size="15" /><strong>NOW I COMBINE BOTH.</strong></div>
        <div class="workflow-statement"><span class="content-eyebrow">TWO SIDES. ONE WORKFLOW.</span><div class="workflow-large">DESIGN <b>→</b> INTERACTION <b>→</b> CODE <b>→</b> DATABASE <b>→</b> DEPLOYMENT</div><p>“My advantage isn't choosing between design and development. It's understanding both.”</p></div>
        <div class="outside-browser"><span class="content-eyebrow">OUTSIDE THE BROWSER</span><div class="interest-tags"><span v-for="interest in interests" :key="interest">{{ interest }}</span></div><p class="easter-egg">STILL SCROLLING? <span>YOU MIGHT AS WELL SAY HI.</span></p></div>
      </div>

      <div v-else-if="item.appId === 'projects'" class="window-content projects-app">
        <template v-if="!selectedProject">
          <div class="content-eyebrow">02 / PROJECTS LAB <span>— CONCEPTS & EXPLORATIONS</span></div>
          <h2 class="content-title">Selected <em>work.</em></h2>
          <p class="content-intro">Ideas in motion, presented honestly. Live and repository links will appear when they're ready.</p>
          <div class="project-grid">
            <button v-for="project in projects" :key="project.id" type="button" class="project-card" :class="`accent-${project.accent}`" @click="selectedProject = project">
              <div class="project-preview">
                <div class="preview-top"><span>ANDREW.OS / LAB</span><span>{{ project.number }} — 03</span></div>
                <div class="preview-visual" :class="`preview-${project.id}`"><span class="preview-stamp">{{ project.number }}</span><strong>{{ project.title }}</strong><small>{{ project.summary }}</small><span class="preview-lines" /></div>
                <div class="preview-bottom"><span>OPEN CASE STUDY</span><ArrowUpRight :size="13" /></div>
              </div>
              <div class="project-card-copy"><div><span class="project-category">{{ project.category }}</span><h3>{{ project.title }}</h3><p>{{ project.summary }}</p></div><span class="project-status">{{ project.status }}</span></div>
            </button>
          </div>
        </template>
        <div v-else class="project-detail">
          <button type="button" class="back-link" @click="selectedProject = null"><ArrowLeft :size="14" /> ALL PROJECTS</button>
          <div class="content-eyebrow">{{ selectedProject.category }} / CASE STUDY</div>
          <div class="detail-hero" :class="`accent-${selectedProject.accent}`"><span>{{ selectedProject.number }} — PROJECT NOTES</span><h2>{{ selectedProject.title }}</h2><p>{{ selectedProject.summary }}</p></div>
          <div class="detail-columns"><section><h3>THE IDEA</h3><p>{{ selectedProject.description }}</p><h3>ROLE</h3><p>{{ selectedProject.role }}</p></section><section><h3>KEY FEATURES</h3><ul><li v-for="feature in selectedProject.features" :key="feature">{{ feature }}</li></ul><h3>TECHNOLOGIES</h3><div class="tag-list"><span v-for="tech in selectedProject.technologies" :key="tech">{{ tech }}</span></div></section></div>
          <div v-if="selectedProject.liveUrl || selectedProject.githubUrl" class="project-links">
            <a v-if="selectedProject.liveUrl" :href="selectedProject.liveUrl" target="_blank" rel="noopener noreferrer">OPEN LIVE PROJECT <ArrowUpRight :size="13" /></a>
            <a v-if="selectedProject.githubUrl" :href="selectedProject.githubUrl" target="_blank" rel="noopener noreferrer">VIEW SOURCE <ArrowUpRight :size="13" /></a>
          </div>
          <div v-else class="detail-link-note"><Info :size="15" /> {{ selectedProject.status }} — no public project links have been supplied.</div>
        </div>
      </div>

      <div v-else-if="item.appId === 'skills'" class="window-content skills-app">
        <div class="content-eyebrow">03 / SKILLS MATRIX</div>
        <h2 class="content-title">Tools for <em>the full picture.</em></h2>
        <p class="content-intro">A practical toolkit across visual design, frontend craft and the systems behind the screen.</p>
        <div class="skill-groups"><section v-for="group in skillGroups" :key="group.name" class="skill-group"><div class="skill-group-heading"><span>{{ group.index }}</span><h3>{{ group.name }}</h3><span>{{ String(group.skills.length).padStart(2, '0') }} TOOLS</span></div><div class="skill-chips"><span v-for="skill in group.skills" :key="skill">{{ skill }}<ArrowUpRight :size="11" /></span></div></section></div>
        <div class="skills-note"><Sparkles :size="14" /> No percentage bars. Just the tools I work with and continue to grow.</div>
      </div>

      <div v-else-if="item.appId === 'archive'" class="window-content archive-app">
        <div class="content-eyebrow">04 / CREATIVE ARCHIVE</div>
        <h2 class="content-title">A visual <em>working archive.</em></h2>
        <p class="content-intro">An editorial home for campaign work, identities and digital graphics. Placeholder studies mark where Andrew's original work can be added.</p>
        <div class="filter-row archive-filters"><button v-for="category in archiveCategories" :key="category" type="button" :class="{ active: archiveFilter === category }" @click="archiveFilter = category">{{ category }}</button></div>
        <div class="archive-grid">
          <button v-for="(piece, index) in filteredArchive" :key="piece.title" type="button" class="archive-piece" :class="`piece-${index % 6}`" @click="selectedArchiveItem = piece">
            <span class="piece-counter">ARCHIVE / {{ String(index + 1).padStart(2, '0') }}</span><span class="piece-title">{{ piece.title }}</span><span class="piece-caption">WORK SAMPLE PLACEHOLDER</span><span class="piece-open"><ArrowUpRight :size="14" /></span>
          </button>
        </div>
        <p class="archive-disclaimer"><Info :size="13" /> Original design work can be added in <code>src/data/creativeArchive.js</code>.</p>
        <div v-if="selectedArchiveItem" class="archive-lightbox" @click.self="selectedArchiveItem = null">
          <button type="button" class="lightbox-close" aria-label="Close preview" @click="selectedArchiveItem = null"><X :size="18" /></button>
          <div class="lightbox-art"><span>CREATIVE ARCHIVE / PREVIEW</span><strong>{{ selectedArchiveItem.title }}</strong><small>Placeholder — replace with original work</small></div>
          <div class="lightbox-caption"><span>{{ selectedArchiveItem.title }}</span><button type="button" @click="selectedArchiveItem = null">CLOSE PREVIEW <X :size="13" /></button></div>
        </div>
      </div>

      <div v-else-if="item.appId === 'anime'" class="window-content anime-app">
        <template v-if="!selectedAnimeId">
          <div class="anime-heading"><div><div class="content-eyebrow">05 / PERSONAL MEDIA LIBRARY</div><h2 class="content-title">Anime <em>archive.</em></h2></div><button type="button" class="button-primary add-title-button" @click="openAnimeEditor()"><Plus :size="14" /> ADD TITLE</button></div>
          <div class="anime-summary"><span><strong>{{ collection.length }}</strong> IN COLLECTION</span><span><strong>{{ collection.filter((entry) => entry.suggested).length }}</strong> SUGGESTIONS</span><span>YOUR WATCH HISTORY, YOUR CALL</span></div>
          <div class="anime-controls">
            <label class="anime-search"><Search :size="14" /><input v-model="animeSearch" type="search" placeholder="Search titles..." /></label>
            <select v-model="animeGenre" aria-label="Filter by genre"><option value="All">All genres</option><option v-for="genre in animeGenres" :key="genre" :value="genre">{{ genre }}</option></select>
            <select v-model="animeStatus" aria-label="Filter by watch status"><option value="All">All statuses</option><option v-for="status in animeStatuses" :key="status" :value="status">{{ status }}</option></select>
            <div class="view-toggle"><button type="button" :class="{ active: animeView === 'grid' }" aria-label="Grid view" @click="animeView = 'grid'"><LayoutGrid :size="14" /></button><button type="button" :class="{ active: animeView === 'rail' }" aria-label="Carousel view" @click="animeView = 'rail'"><GalleryHorizontal :size="14" /></button></div>
          </div>
          <p v-if="animeMessage" class="anime-message" role="status">{{ animeMessage }}</p>
          <div class="anime-grid" :class="{ 'anime-rail': animeView === 'rail' }">
            <article v-for="(entry, index) in filteredAnime" :key="entry.id" class="anime-card">
              <button type="button" class="anime-poster" :class="`poster-tone-${index % 6}`" :aria-label="`View ${entry.title} details`" @click="selectedAnimeId = entry.id">
                <img v-if="entry.image" :src="entry.image" :alt="`${entry.title} poster`" loading="lazy" @error="entry.image = ''" />
                <span v-else class="poster-fallback"><i>{{ entry.title.slice(0, 1) }}</i><strong>{{ entry.title }}</strong><small>ARTWORK NOT ADDED</small></span>
                <span v-if="entry.suggested" class="suggestion-ribbon">SUGGESTED</span><span v-else class="collection-ribbon">COLLECTION</span>
                <span v-if="entry.favourite" class="favourite-mark"><Heart :size="12" fill="currentColor" /></span>
                <span class="poster-year">{{ entry.year || '—' }}</span>
              </button>
              <div class="anime-card-info"><button type="button" class="anime-title-button" @click="selectedAnimeId = entry.id">{{ entry.title }}</button><span>{{ entry.genres?.slice(0, 2).join(' · ') || 'Genre not set' }}</span><select v-model="entry.status" :aria-label="`Watch status for ${entry.title}`"><option v-for="status in animeStatuses" :key="status" :value="status">{{ status }}</option></select></div>
            </article>
            <div v-if="!filteredAnime.length" class="anime-empty">No titles match those filters. Try another search.</div>
          </div>
        </template>
        <div v-else-if="activeAnime" class="anime-detail">
          <button type="button" class="back-link" @click="selectedAnimeId = null"><ArrowLeft :size="14" /> BACK TO ARCHIVE</button>
          <div class="anime-detail-layout">
            <div class="anime-detail-poster" :class="`poster-tone-${collection.indexOf(activeAnime) % 6}`">
              <img v-if="activeAnime.image" :src="activeAnime.image" :alt="`${activeAnime.title} poster`" @error="activeAnime.image = ''" />
              <span v-else class="poster-fallback"><i>{{ activeAnime.title.slice(0, 1) }}</i><strong>{{ activeAnime.title }}</strong><small>ARTWORK NOT ADDED</small></span>
            </div>
            <div class="anime-detail-copy">
              <div class="content-eyebrow">{{ activeAnime.suggested ? 'COMMUNITY SUGGESTION' : 'IN YOUR COLLECTION' }} / ANIME ENTRY</div>
              <h2>{{ activeAnime.title }}</h2>
              <p class="anime-meta">{{ activeAnime.year || 'Year not set' }} <span>·</span> {{ activeAnime.genres?.join(' / ') || 'Genre not set' }}</p>
              <label class="field-label">WATCH STATUS<select v-model="activeAnime.status"><option v-for="status in animeStatuses" :key="status" :value="status">{{ status }}</option></select></label>
              <label class="field-label">PERSONAL RATING <select v-model="activeAnime.rating"><option value="">Not rated</option><option v-for="rating in 10" :key="rating" :value="String(rating)">{{ rating }} / 10</option></select></label>
              <label class="field-label">PERSONAL NOTES<textarea v-model="activeAnime.notes" rows="3" placeholder="Your thoughts, when you're ready..."></textarea></label>
              <div class="anime-detail-actions"><button type="button" class="button-secondary" @click="openAnimeEditor(activeAnime)"><Pencil :size="14" /> EDIT DETAILS</button><button type="button" class="button-secondary" @click="activeAnime.favourite = !activeAnime.favourite"><Heart :size="14" :fill="activeAnime.favourite ? 'currentColor' : 'none'" /> {{ activeAnime.favourite ? 'FAVOURITE' : 'ADD FAVOURITE' }}</button><button type="button" class="button-secondary" :disabled="metadataLoading" @click="fetchAnimeMetadata(activeAnime)"><LoaderCircle v-if="metadataLoading" :size="14" class="spin" /><RefreshCw v-else :size="14" /> {{ metadataLoading ? 'LOOKING UP…' : 'LOOK UP ARTWORK' }}</button><button type="button" class="delete-entry" @click="removeAnime(activeAnime)">REMOVE TITLE</button></div>
              <p class="metadata-note">Artwork and public metadata are optional, fetched from the Jikan API only when requested.</p>
            </div>
          </div>
        </div>
        <div v-if="animeEditorOpen" class="anime-editor-backdrop" @click.self="animeEditorOpen = false">
          <form class="anime-editor" @submit.prevent="saveAnime">
            <button type="button" class="editor-close" aria-label="Close form" @click="animeEditorOpen = false"><X :size="17" /></button>
            <div class="content-eyebrow">PERSONAL COLLECTION</div><h3>{{ animeDraft.id ? 'Edit title.' : 'Add a title.' }}</h3>
            <label class="field-label">TITLE<input v-model.trim="animeDraft.title" required maxlength="100" placeholder="Anime title" /></label>
            <div class="editor-fields"><label class="field-label">RELEASE YEAR<input v-model.number="animeDraft.year" type="number" min="1900" max="2099" placeholder="Year" /></label><label class="field-label">GENRES<input v-model="animeDraft.genreText" placeholder="Action, fantasy" /></label></div>
            <label class="field-label">WATCH STATUS<select v-model="animeDraft.status"><option v-for="status in animeStatuses" :key="status" :value="status">{{ status }}</option></select></label>
            <button type="submit" class="button-primary editor-submit">{{ animeDraft.id ? 'SAVE CHANGES' : 'ADD TO ARCHIVE' }} <ArrowUpRight :size="14" /></button>
          </form>
        </div>
      </div>

      <div v-else-if="item.appId === 'experience'" class="window-content experience-app">
        <div class="content-eyebrow">06 / EXPERIENCE LOG</div>
        <h2 class="content-title">A path through <em>people & pixels.</em></h2>
        <p class="content-intro">The work so far — from hospitality foundations to the intersection of design, digital marketing and development.</p>
        <div class="experience-sequence"><span>HOSPITALITY</span><ArrowRight :size="13" /><span>DESIGN</span><ArrowRight :size="13" /><span>DIGITAL MARKETING</span><ArrowRight :size="13" /><strong>DEVELOPMENT</strong></div>
        <div class="timeline"><article v-for="(entry, index) in experience" :key="`${entry.company}-${entry.role}`" class="timeline-entry"><div class="timeline-marker"><span>{{ String(index + 1).padStart(2, '0') }}</span><i /></div><div class="timeline-body"><div class="timeline-date">{{ entry.year }} <b v-if="entry.marker">{{ entry.marker }}</b></div><h3>{{ entry.company }}</h3><strong>{{ entry.role }}</strong><p>{{ entry.description }}</p></div></article></div>
      </div>

      <div v-else-if="item.appId === 'terminal'" class="window-content terminal-app">
        <div class="content-eyebrow">07 / INTERACTIVE SHELL</div>
        <div class="terminal-heading"><div><h2>andrew<span>@</span>creative-os</h2><small>zsh — portfolio environment</small></div><span class="terminal-online"><i /> READY</span></div>
        <div ref="terminalOutput" class="terminal-output" aria-live="polite">
          <div v-for="(line, index) in terminalLines" :key="index" class="terminal-line" :class="`terminal-${line.type}`"><span v-if="line.type === 'command'" class="terminal-prompt">andrew@os&nbsp; ~ %</span><span>{{ line.text }}</span></div>
          <form class="terminal-input-row" @submit.prevent="runTerminal"><span class="terminal-prompt">andrew@os&nbsp; ~ %</span><input ref="terminalInput" v-model="terminalInputValue" aria-label="Terminal command" autocomplete="off" spellcheck="false" placeholder="type 'help' to see available commands" /></form>
        </div>
        <div class="terminal-hint">TIP: TRY <button type="button" @click="setTerminalCommand('projects')">projects</button>, <button type="button" @click="setTerminalCommand('theme studio')">theme studio</button> OR <button type="button" @click="setTerminalCommand('help')">help</button></div>
      </div>

      <div v-else-if="item.appId === 'contact'" class="window-content contact-app">
        <div class="content-eyebrow">08 / CONTACT TERMINAL</div>
        <div class="contact-grid">
          <div class="contact-intro"><span class="contact-index">LET'S BUILD SOMETHING.</span><h2>Good ideas<br><em>start here.</em></h2><p>Have an idea, project or opportunity? I'd love to hear about it.</p><a class="contact-email" :href="`mailto:${profile.email}`">{{ profile.email }} <ArrowUpRight :size="14" /></a><div class="contact-socials"><span class="content-eyebrow">FIND ME ELSEWHERE</span><a v-for="social in socialItems" :key="social.name" :href="social.url || undefined" :aria-disabled="!social.url" :tabindex="social.url ? 0 : -1" :target="social.url ? '_blank' : undefined" rel="noopener noreferrer"><component :is="social.icon" :size="14" /><span>{{ social.name }}</span><span class="social-placeholder">{{ social.url ? 'OPEN' : 'ADD URL' }}</span></a></div></div>
          <form class="contact-form" @submit.prevent="submitContact">
            <label class="field-label">YOUR NAME<input v-model.trim="contactForm.name" required minlength="2" maxlength="80" autocomplete="name" placeholder="What should I call you?" /></label>
            <label class="field-label">EMAIL ADDRESS<input v-model.trim="contactForm.email" required type="email" autocomplete="email" placeholder="you@example.com" /></label>
            <label class="field-label">WHAT'S ON YOUR MIND?<textarea v-model.trim="contactForm.message" required minlength="10" maxlength="1500" rows="5" placeholder="A project, opportunity, or just a hello..." /></label>
            <button type="submit" class="button-primary contact-submit">OPEN EMAIL DRAFT <Send :size="14" /></button>
            <p v-if="contactMessage" class="contact-form-message" role="status"><Info :size="14" /> {{ contactMessage }}</p>
            <p class="form-disclaimer">This opens your email app with a prepared message. Nothing is sent from this website.</p>
          </form>
        </div>
      </div>

      <div v-else-if="item.appId === 'settings'" class="window-content settings-app">
        <div class="content-eyebrow">SYSTEM PREFERENCES</div><h2 class="content-title">Make yourself <em>at home.</em></h2><p class="content-intro">Your preferences stay on this device.</p>
        <section class="settings-section"><span class="content-eyebrow">INTERFACE MODE</span><div class="mode-options"><button v-for="theme in themes" :key="theme.id" type="button" :class="{ selected: mode === theme.id }" @click="setMode(theme.id)"><span class="mode-swatch" :class="`swatch-${theme.id}`" /><strong>{{ theme.name }}</strong><small>{{ theme.description }}</small><Check v-if="mode === theme.id" :size="15" /></button></div></section>
        <section class="settings-section settings-row"><div><strong>Interface sounds</strong><small>Subtle sounds on application actions. Off until you enable it.</small></div><button type="button" class="toggle-switch" :class="{ on: soundEnabled }" role="switch" :aria-checked="soundEnabled" @click="toggleSound"><i /></button></section>
        <section class="settings-section settings-row"><div><strong>Clock format</strong><small>Choose between 12-hour and 24-hour time.</small></div><button type="button" class="format-switch" @click="toggleClockFormat">{{ clockFormat === '24' ? '24 HOUR' : '12 HOUR' }} <RefreshCw :size="13" /></button></section>
        <section class="settings-section settings-row"><div><strong>Opening sequence</strong><small>Replay the short ANDREW.OS welcome animation.</small></div><button type="button" class="button-secondary" @click="replayBoot"><RotateCcw :size="13" /> REPLAY</button></section>
        <p class="settings-storage"><ShieldCheck :size="14" /> Preferences are stored locally in your browser.</p>
      </div>
    </ApplicationWindow>

    <CommandPalette v-model="commandOpen" :items="commandItems" @close="commandOpen = false" @execute="executeCommand" />

    <div v-if="cursorVisible" class="custom-cursor" :style="{ left: `${cursorPosition.x}px`, top: `${cursorPosition.y}px` }" aria-hidden="true"><span /></div>
    <div class="system-footer"><span>ANDREW.OS <b>V.01</b></span><span>DESIGNED & DEVELOPED BY ANDREW. POWERED BY CREATIVITY.</span><span>© 2026</span></div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, BookOpen, BriefcaseBusiness,
  Check, Command, ContactRound, FolderKanban, GalleryHorizontal, Heart, ImagePlus, Info,
  Camera, CodeXml, LayoutGrid, LoaderCircle, MapPin, Maximize2, Minus, MoveUpRight, Palette, Pencil, Plus,
  RefreshCw, RotateCcw, Search, Send, ShieldCheck, SlidersHorizontal, Sparkles, Terminal,
  UserRound, Volume2, VolumeX, X,
} from '@lucide/vue'
import ApplicationWindow from '../components/os/ApplicationWindow.vue'
import BootSequence from '../components/os/BootSequence.vue'
import CommandPalette from '../components/os/CommandPalette.vue'
import { animeEntries, animeStatuses } from '../data/anime.js'
import { creativeArchive } from '../data/creativeArchive.js'
import { experience } from '../data/experience.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'

const apps = [
  { id: 'about', label: 'About', icon: UserRound, description: 'Identity, background & approach' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, description: 'Projects lab & case studies' },
  { id: 'skills', label: 'Skills', icon: AudioLines, description: 'Design and technology toolkit' },
  { id: 'archive', label: 'Creative archive', icon: Palette, description: 'Visual work & design archive' },
  { id: 'anime', label: 'Anime archive', icon: BookOpen, description: 'Personal anime collection' },
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness, description: 'Professional experience log' },
  { id: 'terminal', label: 'Terminal', icon: Terminal, description: 'Interactive command line' },
  { id: 'contact', label: 'Contact', icon: ContactRound, description: 'Contact details & message form' },
  { id: 'settings', label: 'Settings', icon: SlidersHorizontal, description: 'Theme, sound & preferences' },
]
const quickApps = computed(() => apps.filter((app) => ['about', 'projects', 'anime', 'contact'].includes(app.id)))
const mobileApps = computed(() => apps.filter((app) => ['about', 'projects', 'anime', 'contact'].includes(app.id)))
const themes = [
  { id: 'system', name: 'System', description: 'Dark · electric lime' },
  { id: 'studio', name: 'Studio', description: 'Light · editorial' },
  { id: 'immersive', name: 'Immersive', description: 'Cinematic · experimental' },
]
const interests = ['Music & singing', 'Anime & manga', 'Visual design', 'Building websites', 'Learning technologies', 'Digital culture']
const archiveCategories = ['All work', 'Marketing designs', 'Promotional campaigns', 'Hospitality designs', 'Brand identity', 'Flyers', 'Print designs', 'Digital graphics']
const archivePieces = creativeArchive
const socialItems = [
  { name: 'GitHub', icon: CodeXml, url: profile.socials.github },
  { name: 'LinkedIn', icon: BriefcaseBusiness, url: profile.socials.linkedin },
  { name: 'Instagram', icon: Camera, url: profile.socials.instagram },
]

const stored = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value === null ? fallback : JSON.parse(value)
  } catch {
    return fallback
  }
}
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Storage can be unavailable in private mode. */ }
}

const mode = ref(stored('andrewos-mode', 'system'))
const soundEnabled = ref(stored('andrewos-sound', false))
const clockFormat = ref(stored('andrewos-clock-format', '24'))
const portraitMode = ref('photo')
const showBoot = ref(true)
const commandOpen = ref(false)
const now = ref(new Date())
const isMobile = ref(false)
const scrollProgress = ref(0)
const cursorVisible = ref(false)
const cursorPosition = reactive({ x: -40, y: -40 })
const openWindows = ref([])
const topZIndex = ref(10)
const selectedProject = ref(null)
const archiveFilter = ref('All work')
const selectedArchiveItem = ref(null)
const collection = ref(stored('andrewos-anime', animeEntries.map((entry) => ({ ...entry, genres: [...entry.genres] }))))
const animeSearch = ref('')
const animeGenre = ref('All')
const animeStatus = ref('All')
const animeView = ref('grid')
const selectedAnimeId = ref(null)
const animeMessage = ref('')
const metadataLoading = ref(false)
const animeEditorOpen = ref(false)
const animeDraft = reactive({ id: '', title: '', year: '', genreText: '', status: 'Not set' })
const terminalLines = ref([{ type: 'system', text: 'ANDREW.OS interactive shell. Type “help” to explore.' }])
const terminalInputValue = ref('')
const terminalOutput = ref(null)
const terminalInput = ref(null)
const contactForm = reactive({ name: '', email: '', message: '' })
const contactMessage = ref('')
let clockTimer
let bootTimer
let audioContext
let mouseFrame = 0

const liveTime = computed(() => now.value.toLocaleTimeString([], {
  hour: '2-digit',
  minute: '2-digit',
  hour12: clockFormat.value === '12',
}))
const liveDate = computed(() => now.value.toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase())
const filteredArchive = computed(() => archiveFilter.value === 'All work' ? archivePieces : archivePieces.filter((piece) => piece.category === archiveFilter.value))
const animeGenres = computed(() => [...new Set(collection.value.flatMap((entry) => entry.genres || []))].sort())
const filteredAnime = computed(() => collection.value.filter((entry) => {
  const searchMatch = `${entry.title} ${(entry.genres || []).join(' ')}`.toLowerCase().includes(animeSearch.value.trim().toLowerCase())
  const genreMatch = animeGenre.value === 'All' || entry.genres?.includes(animeGenre.value)
  const statusMatch = animeStatus.value === 'All' || entry.status === animeStatus.value
  return searchMatch && genreMatch && statusMatch
}))
const activeAnime = computed(() => collection.value.find((entry) => entry.id === selectedAnimeId.value))
const commandItems = computed(() => [
  ...apps.map((app) => ({ ...app, keywords: `${app.id} ${app.label}` })),
  { id: 'theme-system', label: 'System mode', description: 'Switch to the dark electric-lime theme', icon: SlidersHorizontal, keywords: 'theme dark lime' },
  { id: 'theme-studio', label: 'Studio mode', description: 'Switch to the light editorial theme', icon: SlidersHorizontal, keywords: 'theme light' },
  { id: 'theme-immersive', label: 'Immersive mode', description: 'Switch to the cinematic theme', icon: SlidersHorizontal, keywords: 'theme cinematic' },
])
const commandShortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'CTRL K'

watch(mode, (value) => save('andrewos-mode', value))
watch(soundEnabled, (value) => save('andrewos-sound', value))
watch(clockFormat, (value) => save('andrewos-clock-format', value))
watch(collection, (value) => save('andrewos-anime', value), { deep: true })

const getApp = (id) => apps.find((app) => app.id === id)
const isAppOpen = (id) => openWindows.value.some((entry) => entry.appId === id)
const focusWindow = (id) => {
  const item = openWindows.value.find((entry) => entry.instanceId === id)
  if (item) item.zIndex = ++topZIndex.value
}
const playTone = (frequency = 460, duration = 0.045) => {
  if (!soundEnabled.value) return
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext
    if (!AudioCtor) return
    audioContext ||= new AudioCtor()
    if (audioContext.state === 'suspended') audioContext.resume()
    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0.035, audioContext.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration)
    oscillator.connect(gain)
    gain.connect(audioContext.destination)
    oscillator.start()
    oscillator.stop(audioContext.currentTime + duration)
  } catch { /* Audio is optional; the interface remains fully usable without it. */ }
}
const openApp = (id) => {
  const existing = openWindows.value.find((entry) => entry.appId === id)
  if (existing) {
    existing.minimized = false
    focusWindow(existing.instanceId)
    playTone(570)
    return
  }
  const width = Math.min(880, window.innerWidth - 36)
  const height = Math.min(680, window.innerHeight - 130)
  openWindows.value.push({
    instanceId: `${id}-${Date.now()}`,
    appId: id,
    x: Math.max(12, Math.round((window.innerWidth - width) / 2 + openWindows.value.length * 17)),
    y: Math.max(58, Math.round((window.innerHeight - height) / 2 + openWindows.value.length * 12)),
    width,
    height,
    zIndex: ++topZIndex.value,
    minimized: false,
    maximized: false,
  })
  playTone(570)
  if (id === 'terminal') nextTick(() => terminalInput.value?.focus())
}
const moveWindow = (id, position) => {
  const item = openWindows.value.find((entry) => entry.instanceId === id)
  if (item) Object.assign(item, position)
}
const minimizeWindow = (id) => {
  const item = openWindows.value.find((entry) => entry.instanceId === id)
  if (item) item.minimized = true
  playTone(330)
}
const maximizeWindow = (id) => {
  const item = openWindows.value.find((entry) => entry.instanceId === id)
  if (item) item.maximized = !item.maximized
  playTone(440)
}
const closeWindow = (id) => {
  openWindows.value = openWindows.value.filter((entry) => entry.instanceId !== id)
  if (openWindows.value.every((entry) => entry.appId !== 'projects')) selectedProject.value = null
  if (openWindows.value.every((entry) => entry.appId !== 'anime')) selectedAnimeId.value = null
  playTone(280)
}
const returnToDesktop = () => {
  openWindows.value.forEach((item) => { item.minimized = true })
  selectedProject.value = null
  selectedAnimeId.value = null
}
const setMode = (value) => { mode.value = value; playTone(540) }
const toggleClockFormat = () => { clockFormat.value = clockFormat.value === '24' ? '12' : '24'; playTone(510) }
const toggleSound = () => {
  soundEnabled.value = !soundEnabled.value
  if (soundEnabled.value) playTone(640)
}
const finishBoot = () => {
  if (!showBoot.value) return
  window.clearTimeout(bootTimer)
  showBoot.value = false
  save('andrewos-intro-complete', true)
  playTone(680, 0.08)
}
const replayBoot = () => {
  showBoot.value = true
  save('andrewos-intro-complete', false)
  window.setTimeout(() => {
    if (showBoot.value) finishBoot()
  }, 1450)
}
const executeCommand = (item) => {
  if (item.id.startsWith('theme-')) {
    setMode(item.id.replace('theme-', ''))
    return
  }
  openApp(item.id)
}
const updateViewport = () => { isMobile.value = window.matchMedia('(max-width: 720px)').matches }
const updateScroll = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0
}
const moveCursor = (event) => {
  if (window.matchMedia('(pointer: coarse)').matches) return
  if (mouseFrame) cancelAnimationFrame(mouseFrame)
  mouseFrame = requestAnimationFrame(() => {
    cursorPosition.x = event.clientX
    cursorPosition.y = event.clientY
    cursorVisible.value = true
  })
}
const magnet = (event) => {
  if (window.matchMedia('(pointer: coarse)').matches) return
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - bounds.left - bounds.width / 2
  const y = event.clientY - bounds.top - bounds.height / 2
  event.currentTarget.style.transform = `translate(${x * 0.07}px, ${y * 0.1}px)`
}
const resetMagnet = (event) => { event.currentTarget.style.transform = '' }

const handleGlobalKeydown = (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    commandOpen.value = !commandOpen.value
  } else if (event.key === 'Escape') {
    if (commandOpen.value) commandOpen.value = false
    else if (selectedArchiveItem.value) selectedArchiveItem.value = null
    else if (animeEditorOpen.value) animeEditorOpen.value = false
    else if (selectedAnimeId.value) selectedAnimeId.value = null
    else if (selectedProject.value) selectedProject.value = null
  } else if (event.ctrlKey && event.key === '`') {
    event.preventDefault()
    openApp('terminal')
  }
}

const clearAnimeMessage = () => { animeMessage.value = '' }
const openAnimeEditor = (entry = null) => {
  Object.assign(animeDraft, entry ? {
    id: entry.id,
    title: entry.title,
    year: entry.year || '',
    genreText: (entry.genres || []).join(', '),
    status: entry.status || 'Not set',
  } : { id: '', title: '', year: '', genreText: '', status: 'Not set' })
  animeEditorOpen.value = true
}
const saveAnime = () => {
  const genres = animeDraft.genreText.split(',').map((genre) => genre.trim()).filter(Boolean)
  if (animeDraft.id) {
    const entry = collection.value.find((item) => item.id === animeDraft.id)
    if (entry) Object.assign(entry, { title: animeDraft.title, year: Number(animeDraft.year) || '', genres, status: animeDraft.status })
    animeMessage.value = 'Title details saved on this device.'
  } else {
    collection.value.unshift({
      id: `personal-${Date.now()}`,
      title: animeDraft.title,
      year: Number(animeDraft.year) || '',
      genres,
      status: animeDraft.status,
      rating: '',
      favourite: false,
      notes: '',
      image: '',
      suggested: false,
    })
    animeMessage.value = 'Title added to your personal archive.'
  }
  animeEditorOpen.value = false
}
const removeAnime = (entry) => {
  if (!window.confirm(`Remove "${entry.title}" from this local archive?`)) return
  collection.value = collection.value.filter((item) => item.id !== entry.id)
  selectedAnimeId.value = null
  animeMessage.value = `${entry.title} was removed from this device.`
}
const fetchAnimeMetadata = async (entry) => {
  metadataLoading.value = true
  animeMessage.value = ''
  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(entry.title)}&limit=1`)
    if (!response.ok) throw new Error('Metadata is temporarily unavailable.')
    const result = await response.json()
    const match = result.data?.[0]
    if (!match) throw new Error('No matching title was found.')
    entry.image = match.images?.jpg?.large_image_url || match.images?.jpg?.image_url || ''
    entry.year = entry.year || match.year || match.aired?.prop?.from?.year || ''
    entry.genres = entry.genres?.length ? entry.genres : (match.genres || []).map((genre) => genre.name)
    animeMessage.value = `Public metadata loaded for ${entry.title}. Your status and rating remain yours to set.`
  } catch (error) {
    animeMessage.value = error.message || 'Could not load metadata. You can try again later.'
  } finally {
    metadataLoading.value = false
  }
}

const setTerminalCommand = (value) => { terminalInputValue.value = value; terminalInput.value?.focus() }
const terminalRespond = (text, type = 'response') => terminalLines.value.push({ type, text })
const runTerminal = async () => {
  const rawCommand = terminalInputValue.value.trim()
  if (!rawCommand) return
  terminalLines.value.push({ type: 'command', text: rawCommand })
  terminalInputValue.value = ''
  const [command, ...args] = rawCommand.toLowerCase().split(/\s+/)
  const responses = {
    help: 'Available commands: help · about · projects · skills · anime · experience · contact · theme [system|studio|immersive] · clock · clear',
    about: 'Andrew Ikpa — creative developer, digital designer and digital marketer based in Nigeria. “Designing interfaces. Building experiences.”',
    projects: 'Opening Projects Lab…',
    skills: 'Opening Skills Matrix…',
    anime: 'Opening Anime Archive…',
    experience: 'Opening Experience Log…',
    contact: `Contact Andrew: ${profile.email}`,
    clock: `Local system time: ${now.value.toLocaleTimeString()} — ${now.value.toLocaleDateString()}`,
  }
  if (command === 'clear') {
    terminalLines.value = []
  } else if (command === 'theme') {
    const requested = args[0]
    if (themes.some((theme) => theme.id === requested)) {
      setMode(requested)
      terminalRespond(`Interface mode set to ${requested}.`)
    } else {
      terminalRespond(`Current mode: ${mode.value}. Try: theme system, theme studio, or theme immersive.`)
    }
  } else if (responses[command]) {
    terminalRespond(responses[command])
    if (['about', 'projects', 'skills', 'anime', 'experience', 'contact'].includes(command)) openApp(command)
  } else {
    terminalRespond(`Command not found: ${command}. Type “help” for available commands.`, 'error')
  }
  await nextTick()
  if (terminalOutput.value) terminalOutput.value.scrollTop = terminalOutput.value.scrollHeight
}

const submitContact = () => {
  const subject = encodeURIComponent(`Portfolio enquiry from ${contactForm.name}`)
  const body = encodeURIComponent(`${contactForm.message}\n\n— ${contactForm.name}\n${contactForm.email}`)
  contactMessage.value = 'Your email app should open with this draft. Nothing has been sent yet.'
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
}

onMounted(() => {
  clockTimer = window.setInterval(() => { now.value = new Date() }, 1000)
  updateViewport()
  updateScroll()
  window.addEventListener('resize', updateViewport)
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('keydown', handleGlobalKeydown)
  window.addEventListener('mousemove', moveCursor, { passive: true })
  if (showBoot.value) bootTimer = window.setTimeout(finishBoot, 1600)
})
onUnmounted(() => {
  window.clearInterval(clockTimer)
  window.clearTimeout(bootTimer)
  window.removeEventListener('resize', updateViewport)
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('keydown', handleGlobalKeydown)
  window.removeEventListener('mousemove', moveCursor)
  if (audioContext) audioContext.close()
})
</script>

<style scoped>
.os-root {
  --bg: #0b0d0b; --panel: #151815; --panel-raised: #1a1e19; --text: #f1f1eb; --muted: #92978e;
  --border: #2c302a; --border-strong: #444a3e; --accent: #c6f04a; --accent-ink: #0b0d0b;
  --hover: #242920; --shadow: rgb(0 0 0 / 24%); --mono: 'DM Mono', monospace; --sans: 'DM Sans', sans-serif; --display: 'Space Grotesk', sans-serif;
  min-height: 100vh; overflow: clip; position: relative; color: var(--text); background: var(--bg);
  font-family: var(--sans); transition: color .35s ease, background .35s ease;
}
@media (pointer: fine) {
  .os-root, .os-root button, .os-root a, .os-root select { cursor: none !important; }
  .os-root input, .os-root textarea { cursor: text !important; }
}
.os-root.mode-studio { --bg: #f2f1e9; --panel: #fbfaf6; --panel-raised: #e8e7de; --text: #1a1d17; --muted: #6d7167; --border: #dadbd1; --border-strong: #afb3a8; --accent: #bbdb3e; --accent-ink: #171b13; --hover: #e8e8dd; --shadow: rgb(38 43 29 / 10%); }
.os-root.mode-immersive { --bg: #0b090d; --panel: #17131b; --panel-raised: #211a24; --text: #f5eff2; --muted: #a59ba5; --border: #352a37; --border-strong: #574453; --accent: #fa7b67; --accent-ink: #1b1010; --hover: #2a202b; --shadow: rgb(0 0 0 / 35%); }
.os-root * { box-sizing: border-box; }
.os-root button, .os-root input, .os-root select, .os-root textarea { font: inherit; }
.os-root button { color: inherit; }
.os-grain { position: fixed; z-index: 0; inset: 0; pointer-events: none; opacity: .14; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.84' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E"); }
.mode-studio .os-grain { opacity: .05; }
.os-scroll-progress { position: fixed; z-index: 9500; top: 0; left: 0; width: 100%; height: 2px; transform-origin: left center; background: var(--accent); pointer-events: none; }
.system-bar { position: relative; z-index: 20; display: flex; align-items: center; justify-content: space-between; min-height: 68px; padding: 0 clamp(20px, 5.3vw, 82px); background: color-mix(in srgb, var(--bg) 88%, transparent); border-bottom: 1px solid var(--border); backdrop-filter: blur(14px); }
.brand-lockup { display: flex; align-items: center; gap: 12px; padding: 0; background: transparent; border: 0; text-align: left; cursor: pointer; }
.brand-mark { display: grid; width: 34px; height: 34px; place-items: center; color: var(--accent-ink); background: var(--accent); font: 700 16px var(--display); }
.brand-mark span { margin-left: -3px; }
.brand-copy { display: grid; gap: 3px; }
.brand-copy strong { font: 700 12px var(--display); letter-spacing: .07em; }
.brand-copy small { color: var(--muted); font: 8px var(--mono); letter-spacing: .11em; }
.system-nav { display: flex; align-items: center; gap: 15px; }
.nav-search { display: flex; align-items: center; gap: 9px; padding: 8px 10px; color: var(--muted) !important; background: transparent; border: 1px solid transparent; border-radius: 5px; cursor: pointer; font: 9px var(--mono) !important; letter-spacing: .08em; }
.nav-search:hover { color: var(--text) !important; background: var(--panel); border-color: var(--border); }
.nav-search kbd { padding: 3px 5px; color: var(--muted); background: var(--panel); border: 1px solid var(--border); border-radius: 3px; font: 8px var(--mono); }
.bar-divider { width: 1px; height: 19px; background: var(--border-strong); }
.system-online { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font: 8px var(--mono); letter-spacing: .08em; white-space: nowrap; }
.system-online i, .live-dot, .availability i, .terminal-online i { width: 6px; height: 6px; display: inline-block; border-radius: 50%; background: var(--accent); box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 52%, transparent); }
.clock-button { display: grid; gap: 3px; padding: 0; text-align: right; background: transparent; border: 0; cursor: pointer; }
.clock-button strong { font: 11px var(--mono); letter-spacing: .04em; }
.clock-button small { color: var(--muted); font: 8px var(--mono); letter-spacing: .06em; }
.icon-control { display: grid; width: 31px; height: 31px; place-items: center; color: var(--muted) !important; background: transparent; border: 1px solid transparent; border-radius: 6px; cursor: pointer; }
.icon-control:hover { color: var(--accent) !important; background: var(--panel); border-color: var(--border); }

.desktop-workspace { position: relative; z-index: 1; width: min(1350px, 100%); margin: 0 auto; padding: clamp(36px, 6vw, 78px) clamp(22px, 6.6vw, 94px) 118px; }
.hero-shell { position: relative; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(310px, .75fr); align-items: center; gap: clamp(34px, 8vw, 112px); min-height: 530px; padding: 10px 0 46px; }
.hero-copy { align-self: center; }
.hero-kicker { display: flex; align-items: center; gap: 9px; margin-bottom: 24px; color: var(--muted); font: 9px var(--mono); letter-spacing: .11em; }
.hero-index { margin-left: auto; color: var(--muted); opacity: .8; }
.hero-copy h1 { margin: 0; font: 600 clamp(57px, 8.3vw, 112px)/.87 var(--display); letter-spacing: -.09em; }
.hero-copy h1 > span { color: var(--accent); }
.hero-copy h1 em { color: transparent; font-style: normal; -webkit-text-stroke: 1px var(--text); }
.brand-statement { margin: 15px 0 0; color: var(--muted); font: 8px var(--mono); letter-spacing: .07em; }
.brand-statement span { color: var(--accent); }
.hero-subline { display: flex; align-items: flex-start; gap: 19px; margin-top: 30px; }
.role-title { flex: 0 0 154px; margin: 0; font: 600 14px/1.5 var(--display); }
.role-title span { color: var(--muted); font-weight: 400; }
.subline-rule { width: 1px; height: 48px; background: var(--border-strong); }
.hero-description { max-width: 310px; margin: 0; color: var(--muted); font-size: 11px; line-height: 1.8; }
.hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.button-primary, .button-secondary { display: inline-flex; align-items: center; justify-content: center; gap: 11px; min-height: 42px; padding: 0 15px; border: 1px solid var(--border-strong); border-radius: 4px; cursor: pointer; font: 9px var(--mono) !important; letter-spacing: .07em; transition: background .2s, color .2s, border-color .2s, transform .2s; }
.button-primary { color: var(--accent-ink) !important; background: var(--accent); border-color: var(--accent); }
.button-primary:hover { filter: brightness(1.07); }
.button-secondary { color: var(--text) !important; background: transparent; }
.button-secondary:hover { color: var(--accent) !important; border-color: var(--accent); }
.button-secondary:disabled { opacity: .55; cursor: wait; }
.availability { display: inline-flex; align-items: center; gap: 7px; margin-left: 8px; color: var(--muted); font-size: 9px; }
.availability i { width: 5px; height: 5px; }
.hero-art { position: relative; min-width: 0; aspect-ratio: .91; overflow: hidden; background: radial-gradient(ellipse at 50% 43%, color-mix(in srgb, var(--accent) 11%, var(--panel)), var(--panel) 69%); border: 1px solid var(--border-strong); }
.portrait-image { position: absolute; inset: 44px 0 49px; width: 100%; height: calc(100% - 93px); object-fit: cover; object-position: center 35%; }
.art-meta, .art-footer { position: absolute; z-index: 2; right: 15px; left: 15px; display: flex; justify-content: space-between; color: var(--muted); font: 7px var(--mono); letter-spacing: .08em; }
.art-meta { top: 15px; }
.art-footer { bottom: 14px; align-items: end; padding-top: 12px; border-top: 1px solid var(--border); }
.art-footer > div:first-child { display: grid; gap: 5px; color: var(--text); font: 8px var(--mono); letter-spacing: .08em; }
.art-footer-label { color: var(--muted); }
.portrait-switch { display: flex; gap: 3px; }
.portrait-switch button { padding: 5px 6px; color: var(--muted); background: transparent; border: 1px solid transparent; cursor: pointer; font: 7px var(--mono); }
.portrait-switch button.active { color: var(--accent); border-color: var(--border-strong); }
.art-corner { position: absolute; z-index: 4; width: 17px; height: 17px; border-color: var(--accent); }
.art-corner-top { top: -1px; left: -1px; border-top: 2px solid; border-left: 2px solid; }
.art-corner-bottom { right: -1px; bottom: -1px; border-right: 2px solid; border-bottom: 2px solid; }
.avatar-art { position: absolute; inset: 44px 0 49px; overflow: hidden; }
.avatar-orbit { position: absolute; top: 50%; left: 50%; width: 78%; aspect-ratio: 1; border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent); border-radius: 50%; transform: translate(-50%, -50%); }
.orbit-two { width: 61%; border-style: dashed; transform: translate(-50%, -50%) rotate(-24deg) scaleY(.55); }
.avatar-aura { position: absolute; inset: 20% 12%; background: radial-gradient(ellipse, color-mix(in srgb, var(--accent) 17%, transparent), transparent 68%); }
.avatar-head { position: absolute; inset: 0; }
.avatar-face { position: absolute; z-index: 2; top: 17%; left: 50%; width: 38%; height: 51%; border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--border-strong)); border-radius: 47% 47% 43% 43%; background: linear-gradient(145deg, #ab8067, #704e44 78%); box-shadow: inset 12px -8px 20px rgb(24 13 13 / 28%); transform: translateX(-50%); }
.avatar-hair { position: absolute; z-index: 3; top: 12%; left: 50%; width: 41%; height: 20%; border-radius: 55% 55% 15% 15%; background: #171716; clip-path: polygon(0 65%,8% 23%,29% 14%,40% 0,58% 12%,88% 11%,100% 53%,93% 100%,77% 73%,64% 57%,48% 66%,31% 50%,13% 87%); transform: translateX(-50%); }
.avatar-ear { position: absolute; z-index: 1; top: 38%; width: 6%; height: 13%; border-radius: 50%; background: #926953; }
.ear-left { left: 30%; }.ear-right { right: 30%; }
.eye { position: absolute; top: 43%; width: 5px; height: 2px; border-radius: 50%; background: #191613; }
.eye-left { left: 25%; }.eye-right { right: 25%; }
.avatar-nose { position: absolute; top: 48%; left: 50%; width: 1px; height: 17px; background: rgb(37 22 17 / 55%); }
.avatar-mouth { position: absolute; top: 75%; left: 50%; width: 14px; height: 5px; border-bottom: 1.5px solid #351d1c; border-radius: 50%; transform: translateX(-50%); }
.avatar-neck { position: absolute; z-index: 1; top: 63%; left: 50%; width: 17%; height: 18%; background: #865b49; transform: translateX(-50%); }
.avatar-shoulders { position: absolute; top: 70%; left: 50%; width: 65%; height: 47%; border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent); border-radius: 50% 50% 0 0; background: linear-gradient(130deg, #202320 10%, #31362f 60%, #141714); transform: translateX(-50%); }
.avatar-label, .avatar-coordinate, .avatar-crosshair { position: absolute; z-index: 4; color: var(--accent); font: 8px var(--mono); }
.avatar-label { right: 10%; bottom: 20%; writing-mode: vertical-rl; }
.avatar-coordinate { bottom: 14%; left: 8%; line-height: 1.8; }
.avatar-crosshair { top: 23%; right: 14%; font-size: 18px; }
.portrait-placeholder { position: absolute; inset: 44px 0 50px; display: grid; align-content: center; justify-items: center; gap: 12px; padding: 20px; text-align: center; }
.portrait-frame { display: grid; width: 66px; height: 66px; place-items: center; color: var(--accent); border: 1px dashed var(--border-strong); }
.portrait-placeholder strong { font: 10px var(--mono); letter-spacing: .1em; }
.portrait-placeholder > span:last-child { color: var(--muted); font-size: 10px; }
.portrait-placeholder code { color: var(--accent); font-family: var(--mono); }
.hero-footnote { position: absolute; right: 0; bottom: 0; left: 0; display: flex; align-items: center; gap: 12px; padding-top: 12px; color: var(--muted); border-top: 1px solid var(--border); font: 8px var(--mono); letter-spacing: .1em; }
.hero-footnote span:last-child { margin-left: auto; }
.scroll-arrow { color: var(--accent); animation: nudge-down 1.8s ease-in-out infinite; }
.desktop-lower { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 35px; margin-top: 22px; padding-top: 22px; border-top: 1px solid var(--border); }
.workflow-panel { min-width: 0; }
.lower-heading { display: flex; justify-content: space-between; margin-bottom: 17px; color: var(--muted); font: 8px var(--mono); letter-spacing: .12em; }
.workflow-steps { display: flex; align-items: center; flex-wrap: wrap; gap: clamp(8px, 2vw, 22px); color: var(--text); font: 9px var(--mono); letter-spacing: .06em; }
.workflow-steps svg { color: var(--accent); }
.quick-apps { display: flex; align-items: center; gap: 7px; }
.quick-label { margin-right: 5px; color: var(--muted); font: 7px var(--mono); white-space: nowrap; }
.quick-app { display: flex; align-items: center; gap: 6px; padding: 8px 9px; color: var(--muted) !important; background: var(--panel); border: 1px solid var(--border); border-radius: 4px; cursor: pointer; font-size: 8px !important; white-space: nowrap; }
.quick-app:hover { color: var(--accent) !important; border-color: var(--border-strong); }
.quick-arrow { opacity: .6; }
.app-dock { position: fixed; z-index: 100; bottom: 27px; left: 50%; display: flex; align-items: center; gap: 4px; max-width: calc(100vw - 32px); padding: 8px 10px; background: color-mix(in srgb, var(--panel) 91%, transparent); border: 1px solid var(--border-strong); border-radius: 9px; box-shadow: 0 13px 45px var(--shadow); backdrop-filter: blur(18px); transform: translateX(-50%); }
.dock-side-label { padding: 0 8px; color: var(--muted); font: 7px var(--mono); letter-spacing: .1em; }
.dock-app { position: relative; display: grid; justify-items: center; gap: 4px; min-width: 53px; padding: 6px 6px 5px; color: var(--muted) !important; background: transparent; border: 0; border-radius: 5px; cursor: pointer; font-size: 7px !important; transition: background .2s, color .2s, transform .2s; }
.dock-app:hover { color: var(--accent) !important; background: var(--hover); transform: translateY(-4px); }
.dock-app.active { color: var(--accent) !important; }
.dock-indicator { position: absolute; bottom: 1px; width: 3px; height: 3px; border-radius: 50%; background: var(--accent); }
.dock-divider { width: 1px; height: 29px; margin: 0 4px; background: var(--border-strong); }
.dock-command { display: flex; align-items: center; gap: 5px; padding: 9px 8px; color: var(--muted) !important; background: transparent; border: 0; cursor: pointer; font: 8px var(--mono) !important; }
.dock-command:hover { color: var(--accent) !important; }
.mobile-nav { display: none; }
.system-footer { position: relative; z-index: 1; display: flex; justify-content: space-between; padding: 16px clamp(20px, 5.3vw, 82px) 21px; color: var(--muted); border-top: 1px solid var(--border); font: 7px var(--mono); letter-spacing: .09em; }
.system-footer b { color: var(--accent); font-weight: 400; }
.custom-cursor { position: fixed; z-index: 9800; width: 23px; height: 23px; border: 1px solid var(--accent); border-radius: 50%; pointer-events: none; transform: translate(-50%, -50%); transition: width .15s, height .15s; }
.custom-cursor span { position: absolute; top: 50%; left: 50%; width: 3px; height: 3px; border-radius: 50%; background: var(--accent); transform: translate(-50%, -50%); }
.is-immersive .hero-art { border-color: color-mix(in srgb, var(--accent) 54%, transparent); }
.is-immersive .hero-copy h1 { letter-spacing: -.1em; }
.is-immersive .avatar-orbit { border-color: color-mix(in srgb, var(--accent) 36%, transparent); }

/* Shared application content */
.window-content { min-height: 100%; padding: 29px clamp(19px, 4vw, 39px) 35px; color: var(--text); }
.content-eyebrow { color: var(--muted); font: 8px var(--mono); letter-spacing: .15em; }
.content-eyebrow > span { color: var(--muted); }
.content-title { margin: 15px 0 12px; font: 500 clamp(29px, 4vw, 43px)/1.07 var(--display); letter-spacing: -.06em; }
.content-title em { color: var(--accent); font-style: normal; }
.content-intro { max-width: 570px; margin: 0 0 25px; color: var(--muted); font-size: 11px; line-height: 1.75; }
.back-link { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 24px; padding: 7px 0; color: var(--muted); background: none; border: 0; cursor: pointer; font: 8px var(--mono); letter-spacing: .1em; }
.back-link:hover { color: var(--accent); }

.about-layout { display: grid; grid-template-columns: 1fr 180px; gap: 32px; align-items: start; margin-top: 24px; }
.about-copy p { margin: 0 0 12px; color: var(--muted); font-size: 11px; line-height: 1.75; }
.about-copy p:first-child { color: var(--text); font-size: 13px; }
.identity-card { display: grid; gap: 10px; min-height: 205px; padding: 15px; background: var(--panel-raised); border: 1px solid var(--border); }
.identity-card > span:first-child { color: var(--muted); font: 7px var(--mono); letter-spacing: .11em; }
.identity-initial { font: 600 67px/.95 var(--display); letter-spacing: -.1em; }
.identity-initial span { color: var(--accent); }
.identity-card strong { font: 14px var(--display); }
.identity-card small { color: var(--muted); font-size: 9px; line-height: 1.6; }
.identity-location { display: flex; align-items: center; gap: 6px; margin-top: auto; color: var(--accent); font: 8px var(--mono); letter-spacing: .1em; }
.signature-progression { display: grid; gap: 9px; margin-top: 25px; padding: 17px 19px; background: var(--panel-raised); border-left: 2px solid var(--accent); color: var(--muted); font: 8px/1.6 var(--mono); letter-spacing: .04em; }
.signature-progression svg { color: var(--accent); }
.signature-progression strong { color: var(--text); }
.workflow-statement { margin-top: 29px; padding: 19px; border: 1px solid var(--border); }
.workflow-large { margin: 13px 0; color: var(--text); font: 600 10px/1.8 var(--mono); letter-spacing: .03em; }
.workflow-large b { padding: 0 5px; color: var(--accent); }
.workflow-statement > p { margin: 0; color: var(--muted); font-size: 10px; font-style: italic; }
.outside-browser { margin-top: 28px; }
.interest-tags, .tag-list { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 12px; }
.interest-tags span, .tag-list span { padding: 7px 9px; color: var(--muted); border: 1px solid var(--border); font-size: 9px; }
.easter-egg { margin: 22px 0 0; font: 600 18px var(--display); letter-spacing: -.04em; }
.easter-egg span { display: block; margin-top: 4px; color: var(--accent); font-size: 12px; letter-spacing: .02em; }

.project-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; }
.project-card { min-width: 0; padding: 0; overflow: hidden; color: var(--text); text-align: left; background: var(--panel-raised); border: 1px solid var(--border); cursor: pointer; transition: border-color .2s, transform .2s; }
.project-card:hover { border-color: var(--accent); transform: translateY(-3px); }
.project-preview { padding: 10px 10px 0; background: var(--panel); }
.preview-top, .preview-bottom { display: flex; justify-content: space-between; color: var(--muted); font: 6px var(--mono); letter-spacing: .09em; }
.preview-visual { position: relative; display: flex; min-height: 170px; flex-direction: column; justify-content: center; overflow: hidden; margin: 10px 0; padding: 15px; color: #141711; background: #d7ed9f; }
.preview-essietials { background: linear-gradient(140deg, #dce8ca, #acbe92); }
.preview-cybercut { color: #f1e8dd; background: linear-gradient(140deg, #a23c32, #371c20 78%); }
.preview-animeform { color: #f4eddd; background: linear-gradient(140deg, #34375e, #15151f 75%); }
.preview-visual > strong { position: relative; z-index: 1; font: 700 clamp(17px, 2vw, 25px)/.93 var(--display); letter-spacing: -.07em; }
.preview-visual > small { position: relative; z-index: 1; margin-top: 10px; font: 7px var(--mono); opacity: .75; }
.preview-stamp { position: absolute; top: 9px; right: 9px; color: currentColor; font: 8px var(--mono); opacity: .6; }
.preview-lines { position: absolute; right: -10px; bottom: -40px; width: 130px; height: 130px; border: 1px solid currentColor; border-radius: 50%; opacity: .23; }
.preview-lines::before, .preview-lines::after { position: absolute; inset: 10px; content: ''; border: 1px solid currentColor; border-radius: 50%; }
.preview-lines::after { inset: 22px; }
.preview-bottom { align-items: center; padding-bottom: 10px; color: var(--text); }
.project-card-copy { display: flex; justify-content: space-between; gap: 8px; padding: 13px 12px 14px; }
.project-category { color: var(--muted); font: 6px var(--mono); letter-spacing: .07em; }
.project-card h3 { margin: 6px 0 3px; font: 600 12px var(--display); letter-spacing: -.02em; }
.project-card-copy p { margin: 0; color: var(--muted); font-size: 9px; }
.project-status { height: fit-content; padding: 5px 6px; color: var(--accent); border: 1px solid var(--border-strong); font: 6px var(--mono); white-space: nowrap; }
.detail-hero { position: relative; min-height: 175px; display: flex; flex-direction: column; justify-content: center; margin: 0 0 23px; padding: 22px; color: #171a13; background: #d7ed9f; }
.detail-hero.accent-violet { color: #f5ecea; background: linear-gradient(135deg, #713745, #20191f); }
.detail-hero.accent-coral { color: #f3eddf; background: linear-gradient(135deg, #3c426c, #181722); }
.detail-hero > span { font: 8px var(--mono); }
.detail-hero h2 { margin: 14px 0 5px; font: 600 clamp(27px, 4vw, 47px)/.95 var(--display); letter-spacing: -.08em; }
.detail-hero p { margin: 0; font-size: 10px; }
.detail-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }
.detail-columns h3 { margin: 13px 0 8px; color: var(--muted); font: 8px var(--mono); letter-spacing: .12em; }
.detail-columns p, .detail-columns li { color: var(--muted); font-size: 10px; line-height: 1.7; }
.detail-columns ul { margin: 0; padding-left: 16px; }
.detail-link-note { display: flex; align-items: center; gap: 8px; margin-top: 24px; padding: 12px; color: var(--muted); background: var(--panel-raised); font-size: 9px; }
.detail-link-note svg { flex: 0 0 auto; color: var(--accent); }
.project-links { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 22px; }
.project-links a { display: inline-flex; align-items: center; gap: 8px; padding: 10px 12px; color: var(--accent); border: 1px solid var(--border-strong); text-decoration: none; font: 8px var(--mono); letter-spacing: .06em; }
.project-links a:hover { border-color: var(--accent); }

.skill-groups { border-top: 1px solid var(--border); }
.skill-group { display: grid; grid-template-columns: 180px 1fr; gap: 20px; padding: 17px 0; border-bottom: 1px solid var(--border); }
.skill-group-heading { display: flex; align-items: center; gap: 10px; }
.skill-group-heading > span:first-child { color: var(--accent); font: 8px var(--mono); }
.skill-group-heading h3 { margin: 0; font: 600 14px var(--display); }
.skill-group-heading > span:last-child { margin-left: auto; color: var(--muted); font: 7px var(--mono); }
.skill-chips { display: flex; flex-wrap: wrap; align-content: center; gap: 7px; }
.skill-chips span { display: inline-flex; align-items: center; gap: 6px; padding: 7px 9px; color: var(--muted); border: 1px solid var(--border); font-size: 9px; transition: color .2s, border-color .2s; }
.skill-chips span:hover { color: var(--accent); border-color: var(--accent); }
.skill-chips svg { color: var(--accent); opacity: .6; }
.skills-note { display: flex; align-items: center; gap: 8px; margin-top: 19px; color: var(--muted); font-size: 9px; }
.skills-note svg { color: var(--accent); }

.filter-row { display: flex; flex-wrap: wrap; gap: 6px; margin: 20px 0; }
.filter-row button { padding: 7px 9px; color: var(--muted); background: none; border: 1px solid var(--border); cursor: pointer; font: 7px var(--mono); }
.filter-row button.active, .filter-row button:hover { color: var(--accent); border-color: var(--accent); }
.archive-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.archive-piece { position: relative; display: flex; min-height: 155px; flex-direction: column; justify-content: space-between; overflow: hidden; padding: 12px; color: #1a1b18; text-align: left; background: #cad781; border: 0; cursor: zoom-in; transition: transform .2s, filter .2s; }
.archive-piece:hover { z-index: 1; filter: saturate(1.16); transform: scale(1.025); }
.archive-piece::after { position: absolute; right: -32px; bottom: -56px; width: 140px; height: 140px; border: 1px solid currentColor; border-radius: 50%; content: ''; opacity: .4; }
.archive-piece.piece-1 { color: #f2e7db; background: #602f3c; }
.archive-piece.piece-2 { color: #20241a; background: #a4baa1; }
.archive-piece.piece-3 { color: #f3f0e5; background: #41456c; }
.archive-piece.piece-4 { color: #211819; background: #dc8267; }
.archive-piece.piece-5 { color: #f5eee4; background: #292b2d; }
.piece-counter, .piece-caption { position: relative; z-index: 1; font: 6px var(--mono); letter-spacing: .09em; }
.piece-title { position: relative; z-index: 1; max-width: 130px; font: 600 21px/.94 var(--display); letter-spacing: -.07em; }
.piece-caption { opacity: .66; }
.piece-open { position: absolute; z-index: 1; right: 10px; top: 10px; }
.archive-disclaimer { display: flex; align-items: center; gap: 7px; margin: 16px 0 0; color: var(--muted); font-size: 9px; }
.archive-disclaimer svg { color: var(--accent); }
.archive-disclaimer code { color: var(--accent); font-family: var(--mono); }
.archive-lightbox { position: fixed; z-index: 10020; inset: 0; display: grid; align-content: center; justify-items: center; padding: 25px; background: rgb(4 5 4 / 90%); backdrop-filter: blur(10px); }
.lightbox-close { position: absolute; top: 20px; right: 20px; display: grid; width: 40px; height: 40px; place-items: center; color: #fff; background: transparent; border: 1px solid #54564e; cursor: pointer; }
.lightbox-art { display: grid; width: min(580px, 100%); aspect-ratio: 1.35; align-content: center; justify-items: center; gap: 15px; color: #171a13; background: linear-gradient(135deg, #d9e89e, #758448); text-align: center; }
.lightbox-art > span, .lightbox-art small { font: 8px var(--mono); letter-spacing: .12em; }
.lightbox-art strong { font: 600 clamp(30px, 8vw, 64px) var(--display); letter-spacing: -.08em; }
.lightbox-caption { display: flex; justify-content: space-between; width: min(580px, 100%); padding-top: 12px; color: white; font: 9px var(--mono); }
.lightbox-caption button { display: flex; align-items: center; gap: 7px; color: #d8d8d0; background: transparent; border: 0; cursor: pointer; font: 8px var(--mono); }

.anime-heading { display: flex; align-items: end; justify-content: space-between; gap: 16px; }
.anime-heading .content-title { margin-bottom: 0; }
.add-title-button { min-height: 34px; }
.anime-summary { display: flex; align-items: center; gap: 18px; margin: 15px 0 18px; padding: 10px 0; color: var(--muted); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); font: 7px var(--mono); letter-spacing: .08em; }
.anime-summary strong { color: var(--text); font-size: 10px; }
.anime-summary span:last-child { margin-left: auto; color: var(--accent); }
.anime-controls { display: flex; align-items: center; gap: 7px; margin-bottom: 17px; }
.anime-search { display: flex; min-width: 130px; flex: 1; align-items: center; gap: 7px; padding: 0 9px; color: var(--muted); border: 1px solid var(--border); }
.anime-search input { width: 100%; min-width: 0; height: 33px; color: var(--text); background: transparent; border: 0; outline: 0; font-size: 9px !important; }
.anime-controls select, .anime-card-info select { min-width: 95px; height: 33px; padding: 0 8px; color: var(--muted); background: var(--panel-raised); border: 1px solid var(--border); border-radius: 0; font-size: 8px !important; }
.view-toggle { display: flex; border: 1px solid var(--border); }
.view-toggle button { display: grid; width: 31px; height: 31px; place-items: center; color: var(--muted); background: transparent; border: 0; cursor: pointer; }
.view-toggle button.active { color: var(--accent); background: var(--hover); }
.anime-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px 10px; }
.anime-grid.anime-rail { display: flex; overflow-x: auto; padding-bottom: 9px; scroll-snap-type: x mandatory; }
.anime-rail .anime-card { flex: 0 0 132px; scroll-snap-align: start; }
.anime-card { min-width: 0; }
.anime-poster { position: relative; display: block; width: 100%; aspect-ratio: .71; overflow: hidden; padding: 0; background: #27302a; border: 1px solid var(--border); cursor: pointer; }
.anime-poster > img, .anime-detail-poster > img { width: 100%; height: 100%; object-fit: cover; }
.poster-tone-0 { background: linear-gradient(145deg, #d0a247, #395c48 72%, #17271f); }
.poster-tone-1 { background: linear-gradient(150deg, #e1ab64, #815437 70%, #271e1e); }
.poster-tone-2 { background: linear-gradient(155deg, #bb493a, #3f2427 65%, #151414); }
.poster-tone-3 { background: linear-gradient(140deg, #7a9c7a, #36453e 62%, #1a211f); }
.poster-tone-4 { background: linear-gradient(155deg, #81a9ba, #414f64 65%, #191f2a); }
.poster-tone-5 { background: linear-gradient(155deg, #a58690, #483544 62%, #19161b); }
.poster-fallback { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; padding: 10px; color: #f7f3e7; text-align: left; }
.poster-fallback::after { position: absolute; top: -24%; right: -43%; width: 130%; height: 67%; border: 1px solid rgb(255 255 255 / 28%); border-radius: 50%; content: ''; transform: rotate(-35deg); }
.poster-fallback i { position: absolute; top: 12%; left: 8%; color: rgb(255 255 255 / 17%); font: 600 105px/.9 var(--display); font-style: normal; }
.poster-fallback strong { position: relative; z-index: 1; font: 600 13px/1.05 var(--display); text-shadow: 0 2px 9px rgb(0 0 0 / 45%); }
.poster-fallback small { position: relative; z-index: 1; margin-top: 6px; font: 5px var(--mono); letter-spacing: .08em; opacity: .67; }
.suggestion-ribbon, .collection-ribbon { position: absolute; z-index: 2; top: 7px; left: 7px; padding: 4px 5px; color: #11150d; background: #c6f04a; font: 5px var(--mono); letter-spacing: .07em; }
.suggestion-ribbon { color: #f3eee9; background: #64536d; }
.favourite-mark { position: absolute; z-index: 3; top: 7px; right: 7px; color: #ff887d; }
.poster-year { position: absolute; z-index: 2; right: 7px; bottom: 7px; padding: 4px 5px; color: #fff; background: rgb(8 10 8 / 66%); font: 7px var(--mono); }
.anime-card-info { display: grid; gap: 5px; padding-top: 7px; }
.anime-title-button { overflow: hidden; padding: 0; color: var(--text); background: transparent; border: 0; text-align: left; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; font: 600 9px var(--display); }
.anime-title-button:hover { color: var(--accent); }
.anime-card-info > span { overflow: hidden; color: var(--muted); text-overflow: ellipsis; white-space: nowrap; font-size: 7px; }
.anime-card-info select { width: 100%; min-width: 0; height: 25px; padding: 0 5px; font-size: 7px !important; }
.anime-empty { grid-column: 1/-1; padding: 35px 10px; color: var(--muted); text-align: center; font-size: 11px; }
.anime-message { margin: -5px 0 12px; color: var(--accent); font-size: 9px; }
.anime-detail-layout { display: grid; grid-template-columns: 180px 1fr; gap: 24px; }
.anime-detail-poster { position: relative; aspect-ratio: .71; overflow: hidden; background: #28332d; }
.anime-detail-poster .poster-fallback { padding: 15px; }
.anime-detail-poster .poster-fallback strong { font-size: 19px; }
.anime-detail-copy h2 { margin: 13px 0 5px; font: 600 clamp(26px, 4vw, 40px)/1 var(--display); letter-spacing: -.06em; }
.anime-meta { margin: 0 0 17px; color: var(--muted); font-size: 9px; }
.anime-meta span { margin: 0 5px; color: var(--accent); }
.field-label { display: grid; gap: 6px; margin: 13px 0; color: var(--muted); font: 7px var(--mono); letter-spacing: .1em; }
.field-label input, .field-label select, .field-label textarea { width: 100%; min-height: 35px; padding: 9px 10px; color: var(--text); background: var(--panel-raised); border: 1px solid var(--border); border-radius: 0; outline: none; font: 10px var(--sans); letter-spacing: 0; resize: vertical; }
.field-label input:focus, .field-label select:focus, .field-label textarea:focus { border-color: var(--accent); }
.field-label input::placeholder, .field-label textarea::placeholder { color: var(--muted); opacity: .7; }
.anime-detail-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 15px; }
.anime-detail-actions .button-secondary { min-height: 34px; padding: 0 9px; font-size: 7px !important; }
.delete-entry { margin-left: auto; padding: 8px; color: #df8377; background: transparent; border: 0; cursor: pointer; font: 7px var(--mono); }
.metadata-note { margin: 13px 0 0; color: var(--muted); font-size: 8px; line-height: 1.6; }
.anime-editor-backdrop { position: fixed; z-index: 10030; inset: 0; display: grid; place-items: center; padding: 16px; background: rgb(4 5 4 / 70%); backdrop-filter: blur(7px); }
.anime-editor { position: relative; width: min(420px, 100%); padding: 25px; color: var(--text); background: var(--panel); border: 1px solid var(--border-strong); box-shadow: 0 20px 70px rgb(0 0 0 / 45%); }
.anime-editor h3 { margin: 9px 0 20px; font: 600 28px var(--display); letter-spacing: -.06em; }
.editor-close { position: absolute; top: 14px; right: 14px; display: grid; width: 29px; height: 29px; place-items: center; color: var(--muted); background: transparent; border: 1px solid var(--border); cursor: pointer; }
.editor-fields { display: grid; grid-template-columns: .65fr 1.35fr; gap: 10px; }
.editor-submit { width: 100%; margin-top: 10px; }
.spin { animation: spin 1s linear infinite; }

.experience-sequence { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: 23px 0 26px; padding: 13px; color: var(--muted); background: var(--panel-raised); font: 7px var(--mono); letter-spacing: .06em; }
.experience-sequence svg { color: var(--accent); }
.experience-sequence strong { color: var(--accent); font-weight: 400; }
.timeline { position: relative; display: grid; gap: 0; }
.timeline::before { position: absolute; top: 7px; bottom: 13px; left: 18px; width: 1px; background: var(--border-strong); content: ''; }
.timeline-entry { position: relative; display: grid; grid-template-columns: 38px 1fr; gap: 14px; padding: 0 0 24px; }
.timeline-marker { position: relative; z-index: 1; display: grid; justify-items: center; align-content: start; gap: 8px; }
.timeline-marker span { display: grid; width: 37px; height: 24px; place-items: center; color: var(--accent); background: var(--panel); border: 1px solid var(--border-strong); font: 8px var(--mono); }
.timeline-marker i { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }
.timeline-body { padding: 2px 0 0; }
.timeline-date { color: var(--accent); font: 8px var(--mono); letter-spacing: .09em; }
.timeline-date b { margin-left: 8px; color: var(--muted); font-weight: 400; }
.timeline-body h3 { margin: 6px 0 3px; font: 600 15px var(--display); }
.timeline-body > strong { color: var(--muted); font-size: 10px; font-weight: 500; }
.timeline-body p { margin: 7px 0 0; color: var(--muted); font-size: 9px; line-height: 1.6; }

.terminal-app { display: flex; min-height: 100%; flex-direction: column; background: #0c0e0c; color: #d7dfca; }
.terminal-app .content-eyebrow { color: #80877b; }
.terminal-heading { display: flex; align-items: end; justify-content: space-between; margin: 17px 0 14px; padding-bottom: 13px; border-bottom: 1px solid #272c24; }
.terminal-heading h2 { margin: 0 0 4px; font: 500 18px var(--mono); }
.terminal-heading h2 span { color: #c6f04a; }
.terminal-heading small { color: #7f887b; font: 8px var(--mono); }
.terminal-online { display: flex; align-items: center; gap: 7px; color: #929b8c; font: 8px var(--mono); }
.terminal-output { min-height: 250px; flex: 1; overflow: auto; font: 10px/1.75 var(--mono); }
.terminal-line { display: flex; gap: 12px; margin-bottom: 3px; white-space: pre-wrap; overflow-wrap: anywhere; }
.terminal-prompt { flex: 0 0 auto; color: #c6f04a; }
.terminal-command { color: #eff3e8; }
.terminal-system { color: #8d9688; }
.terminal-response { color: #c3ccbb; }
.terminal-error { color: #ec8577; }
.terminal-input-row { display: flex; gap: 12px; margin-top: 6px; }
.terminal-input-row input { min-width: 0; flex: 1; padding: 0; color: #f2f4eb; background: transparent; border: 0; outline: 0; font: 10px var(--mono); }
.terminal-input-row input::placeholder { color: #5e655a; }
.terminal-hint { margin-top: 17px; padding-top: 12px; color: #687064; border-top: 1px solid #272c24; font: 7px var(--mono); }
.terminal-hint button { padding: 3px 4px; color: #c6f04a; background: transparent; border: 0; cursor: pointer; font: inherit; }

.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(25px, 5vw, 55px); margin-top: 25px; }
.contact-index { color: var(--accent); font: 8px var(--mono); letter-spacing: .14em; }
.contact-intro h2 { margin: 14px 0; font: 600 clamp(39px, 6vw, 65px)/.93 var(--display); letter-spacing: -.08em; }
.contact-intro h2 em { color: var(--accent); font-style: normal; }
.contact-intro > p { max-width: 260px; color: var(--muted); font-size: 11px; line-height: 1.75; }
.contact-email { display: inline-flex; align-items: center; gap: 9px; margin-top: 12px; padding: 0 0 7px; color: var(--text); border-bottom: 1px solid var(--accent); text-decoration: none; font: 10px var(--mono); }
.contact-email svg { color: var(--accent); }
.contact-socials { display: grid; gap: 8px; margin-top: 29px; }
.contact-socials > .content-eyebrow { margin-bottom: 3px; }
.contact-socials a { display: flex; align-items: center; gap: 9px; min-height: 33px; padding: 0 9px; color: var(--muted); border: 1px solid var(--border); text-decoration: none; font-size: 9px; }
.contact-socials a:hover:not([aria-disabled='true']) { color: var(--accent); border-color: var(--accent); }
.contact-socials a[aria-disabled='true'] { cursor: default; opacity: .62; }
.social-placeholder { margin-left: auto; font: 7px var(--mono); }
.contact-form { padding: 17px; background: var(--panel-raised); border: 1px solid var(--border); }
.contact-form .field-label:first-child { margin-top: 0; }
.contact-submit { width: 100%; margin-top: 5px; }
.contact-form-message { display: flex; gap: 7px; color: var(--accent); font-size: 9px; line-height: 1.6; }
.contact-form-message svg { flex: 0 0 auto; }
.form-disclaimer { color: var(--muted); font-size: 8px; line-height: 1.5; }

.settings-section { margin: 26px 0 0; }
.mode-options { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 11px; }
.mode-options > button { position: relative; display: grid; justify-items: start; gap: 7px; padding: 10px; text-align: left; background: var(--panel-raised); border: 1px solid var(--border); cursor: pointer; }
.mode-options > button.selected { border-color: var(--accent); }
.mode-options > button > svg { position: absolute; top: 10px; right: 10px; color: var(--accent); }
.mode-swatch { display: block; width: 100%; height: 46px; border: 1px solid var(--border); }
.swatch-system { background: linear-gradient(135deg, #0b0d0b 50%, #c6f04a 50%); }
.swatch-studio { background: linear-gradient(135deg, #f2f1e9 50%, #171a13 50%); }
.swatch-immersive { background: linear-gradient(135deg, #0b090d 50%, #fa7b67 50%); }
.mode-options strong { font: 600 11px var(--display); }
.mode-options small { color: var(--muted); font-size: 8px; }
.settings-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 13px 0; border-bottom: 1px solid var(--border); }
.settings-row > div { display: grid; gap: 5px; }
.settings-row > div strong { font-size: 10px; }
.settings-row > div small { color: var(--muted); font-size: 9px; }
.toggle-switch { width: 39px; height: 22px; padding: 3px; background: var(--panel-raised); border: 1px solid var(--border-strong); border-radius: 20px; cursor: pointer; }
.toggle-switch i { display: block; width: 14px; height: 14px; border-radius: 50%; background: var(--muted); transition: transform .2s, background .2s; }
.toggle-switch.on { background: var(--accent); border-color: var(--accent); }
.toggle-switch.on i { background: var(--accent-ink); transform: translateX(16px); }
.format-switch { display: flex; align-items: center; gap: 8px; padding: 8px; color: var(--accent); background: var(--panel-raised); border: 1px solid var(--border); cursor: pointer; font: 8px var(--mono); }
.settings-row .button-secondary { min-height: 32px; padding: 0 9px; font-size: 8px !important; }
.settings-storage { display: flex; align-items: center; gap: 8px; margin-top: 24px; color: var(--muted); font-size: 9px; }
.settings-storage svg { color: var(--accent); }

@keyframes nudge-down { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
@keyframes spin { to { transform: rotate(360deg); } }
@media (max-width: 1000px) {
  .desktop-workspace { padding-inline: 5vw; }
  .hero-shell { gap: 42px; }
  .hero-copy h1 { font-size: clamp(60px, 9.2vw, 92px); }
  .desktop-lower { grid-template-columns: 1fr; }
  .quick-apps { flex-wrap: wrap; }
  .quick-label { flex-basis: 100%; }
}
@media (max-width: 720px) {
  .system-bar { min-height: 60px; padding: 0 16px; }
  .brand-mark { width: 30px; height: 30px; }
  .brand-copy small { display: none; }
  .system-nav { gap: 8px; }
  .nav-search { padding: 7px; }
  .nav-search span, .nav-search kbd, .system-online, .desktop-only:not(.clock-button), .bar-divider.desktop-only { display: none; }
  .clock-button.desktop-only { display: grid; }
  .clock-button small { display: none; }
  .desktop-workspace { padding: 36px 20px 105px; }
  .hero-shell { grid-template-columns: 1fr; gap: 31px; min-height: auto; padding-bottom: 47px; }
  .hero-copy h1 { font-size: clamp(64px, 16vw, 100px); }
  .hero-kicker { margin-bottom: 20px; font-size: 8px; }
  .hero-subline { gap: 12px; margin-top: 24px; }
  .role-title { flex-basis: 126px; font-size: 12px; }
  .hero-description { font-size: 10px; }
  .hero-actions { gap: 8px; margin-top: 20px; }
  .button-primary, .button-secondary { min-height: 40px; padding-inline: 11px; font-size: 8px !important; }
  .availability { flex-basis: 100%; margin: 3px 0 0; }
  .hero-art { width: min(100%, 420px); aspect-ratio: 1.14; justify-self: center; }
  .hero-footnote { font-size: 7px; }
  .desktop-lower { gap: 22px; margin-top: 17px; padding-top: 17px; }
  .workflow-steps { gap: 7px; font-size: 7px; }
  .workflow-steps svg { width: 10px; }
  .quick-apps { display: none; }
  .app-dock { display: none; }
  .mobile-nav { position: fixed; z-index: 900; right: 0; bottom: 0; left: 0; display: flex; justify-content: space-around; min-height: 63px; padding: 6px 5px max(6px, env(safe-area-inset-bottom)); background: color-mix(in srgb, var(--panel) 95%, transparent); border-top: 1px solid var(--border-strong); backdrop-filter: blur(16px); }
  .mobile-nav button { display: grid; min-width: 53px; place-items: center; gap: 3px; padding: 4px 7px; color: var(--muted); background: transparent; border: 0; cursor: pointer; font: 7px var(--mono); }
  .mobile-nav button.active, .mobile-nav button:hover { color: var(--accent); }
  .system-footer { padding: 13px 16px 76px; font-size: 6px; }
  .system-footer span:nth-child(2) { display: none; }
  .about-layout { grid-template-columns: 1fr; }
  .identity-card { grid-template-columns: 1fr 1fr; min-height: 150px; }
  .identity-card > span:first-child, .identity-location { grid-column: 1/-1; }
  .identity-initial { grid-row: 2/5; }
  .identity-card strong, .identity-card small { grid-column: 2; }
  .project-grid { grid-template-columns: 1fr; }
  .project-preview { padding-inline: 13px; }
  .preview-visual { min-height: 178px; }
  .project-card-copy { padding-inline: 14px; }
  .project-category { font-size: 7px; }
  .project-card h3 { font-size: 14px; }
  .project-card-copy p { font-size: 10px; }
  .skill-group { grid-template-columns: 1fr; gap: 11px; }
  .skill-group-heading > span:last-child { margin-left: auto; }
  .archive-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .archive-piece { min-height: 139px; }
  .anime-controls { flex-wrap: wrap; }
  .anime-search { flex-basis: 100%; }
  .anime-controls select { flex: 1; }
  .anime-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px 9px; }
  .anime-summary { gap: 9px; font-size: 6px; }
  .anime-summary span:last-child { display: none; }
  .anime-heading { align-items: start; }
  .anime-heading .content-title { font-size: 30px; }
  .anime-detail-layout { grid-template-columns: 115px 1fr; gap: 15px; }
  .anime-detail-copy h2 { font-size: 25px; }
  .anime-detail-actions .button-secondary { flex: 1; }
  .delete-entry { margin-left: 0; }
  .experience-sequence { gap: 7px; font-size: 6px; }
  .experience-sequence svg { width: 10px; }
  .contact-grid { grid-template-columns: 1fr; gap: 28px; }
  .contact-intro h2 { font-size: 52px; }
  .contact-socials { grid-template-columns: 1fr 1fr; }
  .contact-socials > .content-eyebrow { grid-column: 1/-1; }
  .contact-socials a { gap: 5px; padding-inline: 6px; font-size: 8px; }
  .contact-form { padding: 14px; }
  .mode-options { grid-template-columns: 1fr; }
  .mode-options > button { grid-template-columns: 54px 1fr; align-items: center; column-gap: 10px; }
  .mode-swatch { grid-row: 1/3; height: 40px; }
  .mode-options > button > svg { top: 50%; transform: translateY(-50%); }
  .mode-options small { padding-right: 15px; }
}
@media (max-width: 420px) {
  .hero-copy h1 { font-size: 60px; }
  .hero-index { display: none; }
  .hero-art { aspect-ratio: 1.08; }
  .availability { font-size: 8px; }
  .window-content { padding: 23px 17px 28px; }
  .content-title { font-size: 31px; }
  .anime-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .anime-detail-layout { grid-template-columns: 1fr; }
  .anime-detail-poster { width: 130px; }
  .anime-detail-actions { flex-direction: column; align-items: stretch; }
  .anime-detail-actions .button-secondary { justify-content: center; }
  .delete-entry { align-self: start; }
  .contact-socials { grid-template-columns: 1fr; }
  .contact-socials > .content-eyebrow { grid-column: auto; }
  .system-footer { font-size: 5px; }
}
@media (pointer: coarse) { .custom-cursor { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .os-root *, .os-root *::before, .os-root *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .scroll-arrow { animation: none; }
}
</style>
