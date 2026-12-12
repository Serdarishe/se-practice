<?php
declare(strict_types=1);

function renderPage(array $strings, string $language, string $page, array $data = []): void
{
    $t = static fn(string $key): string => escape($strings[$key]);
    $url = static fn(string $route): string => escape(pagePath($language, $route));
    $css = static fn(string $file): string => '/assets/' . $file
        . '?v=' . substr(hash_file('sha256', PORTFOLIO_ASSETS_DIR . '/' . $file), 0, 12);
    $title = $page === 'home' ? 'Serdar Dundar' : $strings['title_' . $page] . ' | Serdar Dundar';
    $description = $strings['meta_' . $page];
    $languageNames = ['kk' => 'Қазақша', 'ru' => 'Русский', 'en' => 'English'];
    $nav = ['home', 'about', 'projects', 'activities', 'plans', 'contact'];
    $profileUrl = 'https://github.com/Serdarishe';
    ?>
<!doctype html>
<html lang="<?= escape($language) ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="<?= escape($description) ?>">
    <title><?= escape($title) ?></title>
    <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
    <script src="/assets/theme.js"></script>
    <link rel="stylesheet" href="<?= $css('style.css') ?>">
    <link rel="stylesheet" href="<?= $css('portfolio.css') ?>">
    <script defer src="/assets/portfolio.js"></script>
    <script defer src="/assets/presentation.js"></script>
    <?php foreach (LANGUAGES as $code): ?>
        <?php if (in_array($page, PAGES, true)): ?>
        <link rel="alternate" hreflang="<?= $code ?>" href="<?= escape(pagePath($code, $page)) ?>">
        <?php endif; ?>
    <?php endforeach; ?>
</head>
<body class="php-portfolio">
<a class="skip" href="#content"><?= $t('skip') ?></a>
<header class="mast wrap glass-surface">
    <a class="brand" href="<?= $url('home') ?>">Serdar Dundar</a>
    <nav id="menu" aria-label="<?= $t('nav') ?>">
        <?php foreach ($nav as $route): ?>
        <a href="<?= $url($route) ?>"<?= $page === $route ? ' aria-current="page"' : '' ?>><?= $t('title_' . $route) ?></a>
        <?php endforeach; ?>
    </nav>
    <div class="head-tools">
    <div class="locales" role="group" aria-label="<?= $t('language') ?>">
        <?php foreach ($languageNames as $code => $name):
            $target = match ($page) {
                'login', 'inbox' => adminPath($page, $code),
                'missing', 'error' => pagePath($code, '404'),
                default => pagePath($code, $page),
            };
        ?>
        <a href="<?= escape($target) ?>" lang="<?= $code ?>" hreflang="<?= $code ?>" aria-label="<?= escape($name) ?>"<?= $language === $code ? ' aria-current="true"' : '' ?>><?= strtoupper($code) ?></a>
        <?php endforeach; ?>
    </div>
    <button type="button" class="theme-toggle" aria-label="<?= $t('theme_dark') ?>" aria-pressed="false" data-light="<?= $t('theme_to_light') ?>" data-dark="<?= $t('theme_to_dark') ?>" hidden></button>
    <button type="button" class="menu-toggle" aria-label="<?= $t('menu') ?>" aria-expanded="false" aria-controls="menu" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <path class="menu-line-top" d="M5 8h14"/>
            <path class="menu-line-bottom" d="M5 16h14"/>
        </svg>
    </button>
    </div>
</header>
<main id="content" class="wrap" tabindex="-1">
<?php if ($page === 'home'): ?>
    <section class="hero" aria-labelledby="name">
        <div class="hero-copy">
            <p class="hero-role"><?= $t('hero_title') ?></p>
            <h1 class="hero-name" id="name">Serdar Dundar</h1>
            <p class="hero-intro"><?= $t('positioning') ?></p>
            <div class="actions"><a class="hero-button" href="<?= $url('projects') ?>"><?= $t('my_projects') ?></a><a href="<?= $profileUrl ?>">GitHub</a></div>
        </div>
        <figure class="hero-image">
            <img class="hero-portrait" src="/assets/portrait.webp" width="400" height="400" fetchpriority="high" alt="<?= $t('portrait_alt') ?>">
            <figcaption><?= $t('abbr') ?> · <?= $t('city') ?></figcaption>
        </figure>
    </section>
    <section class="project-section" aria-labelledby="selected-projects">
        <h2 id="selected-projects"><?= $t('selected_projects') ?></h2>
        <div>
            <?php projectList($t); ?>
            <p class="hackathons"><?= $t('hackathons') ?></p>
        </div>
    </section>
    <section class="profile-section" aria-labelledby="home-profile">
        <h2 id="home-profile"><?= $t('about') ?></h2>
        <div class="profile-content">
            <div class="profile-copy"><p><?= $t('uni') ?> (<?= $t('abbr') ?>)</p><p class="education-period">2024–2028 · <?= $t('city') ?></p></div>
            <div class="profile-facts">
                <section class="job"><h3><?= $t('experience') ?></h3><p><?= $t('teacher') ?> · <?= $t('school') ?></p><p class="dates"><?= $t('date') ?></p></section>
                <a class="contact-link" href="<?= $url('contact') ?>"><?= $t('title_contact') ?></a>
            </div>
        </div>
    </section>
<?php else: ?>
    <div class="page-heading"><h1><?= $t('title_' . $page) ?></h1></div>
    <div class="page-body">
    <?php if (!empty($data['errors'])): ?>
        <ul class="notice error-message" role="alert">
        <?php foreach ($data['errors'] as $key): ?><li><?= $t($key) ?></li><?php endforeach; ?>
        </ul>
    <?php endif; ?>
    <?php switch ($page):
    case 'about': ?>
        <div class="detail-grid">
            <div class="panel"><h2><?= $t('edu') ?></h2><p><?= $t('uni') ?><br><?= $t('student') ?><br>2024–2028</p></div>
            <div class="panel job"><h2><?= $t('experience') ?></h2><p><?= $t('teacher') ?><br><?= $t('school') ?><br><?= $t('date') ?></p></div>
        </div>
        <section class="interests about-interests" aria-labelledby="about-interests-title">
            <h2 id="about-interests-title"><?= $t('off') ?></h2>
            <div class="interest-grid"><?php interestItems($t); ?></div>
        </section>
        <section class="panel course-panel" id="studies">
            <div class="panel-head"><h2><?= $t('courses_heading') ?></h2><span class="count"><?= $t('course_count') ?></span></div>
            <div class="search" hidden><label class="sr" for="query"><?= $t('search') ?></label><input id="query" type="search" placeholder="<?= $t('search') ?>"><button type="button" id="clear" hidden><?= $t('clear') ?></button></div>
            <p id="results" class="sr" role="status" data-subjects="<?= $t('subjects') ?>"></p>
            <div class="courses">
                <?php foreach ($strings['courses'] as $key => $course): ?>
                <details id="course-<?= escape($key) ?>">
                    <summary><?= escape($course['name']) ?><span class="expand" aria-hidden="true"></span></summary>
                    <p><?= escape($course['description']) ?><?php if ($key === 'ai'): ?><span class="term"><?= $t('term') ?></span><?php endif; ?></p>
                </details>
                <?php endforeach; ?>
            </div>
            <p id="empty" hidden><?= $t('empty') ?></p>
        </section>
        <?php break; case 'projects': ?>
        <?php projectList($t, 'h2'); ?>
        <p class="page-link"><a href="<?= $profileUrl ?>" target="_blank" rel="noopener">GitHub / Serdarishe</a></p>
        <?php break; case 'activities': ?>
        <div class="detail-grid">
            <section class="panel"><h2><?= $t('hackathons_title') ?></h2><p><?= $t('hackathons') ?></p></section>
            <section class="panel"><h2><?= $t('languages') ?></h2><ul class="chips">
                <?php foreach ($strings['spoken'] as $spoken): ?><li><?= escape($spoken) ?></li><?php endforeach; ?>
            </ul></section>
            <?php interestItems($t, 'h2'); ?>
        </div>
        <?php break; case 'plans': ?>
        <div class="prose"><p><?= $t('goal') ?></p><p><?= $t('technical_interests') ?></p></div>
        <?php break; case 'contact':
            $fields = $data['fields'] ?? [];
        ?>
        <p class="page-link"><a href="<?= $profileUrl ?>" target="_blank" rel="noopener">GitHub / Serdarishe</a></p>
        <?php if (!configured()): ?><p class="notice"><?= $t('unavailable') ?></p>
        <?php else: ?>
        <?php if (!empty($data['success'])): ?><p class="notice" role="status"><?= $t('success') ?></p><?php endif; ?>
        <form class="contact-form" method="post" action="<?= $url('contact') ?>">
            <input type="hidden" name="csrf" value="<?= escape(csrf()) ?>">
            <div class="trap" hidden><label for="website">Website</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
            <label for="contact-name"><?= $t('name_field') ?></label>
            <input id="contact-name" name="name" autocomplete="name" maxlength="80" required value="<?= escape($fields['name'] ?? '') ?>">
            <label for="contact-email"><?= $t('email_field') ?></label>
            <input id="contact-email" type="email" name="email" autocomplete="email" maxlength="254" required value="<?= escape($fields['email'] ?? '') ?>">
            <label for="contact-message"><?= $t('message_field') ?></label>
            <textarea id="contact-message" name="message" rows="7" minlength="10" maxlength="2000" required><?= escape($fields['message'] ?? '') ?></textarea>
            <p><a href="<?= $url('privacy') ?>"><?= $t('title_privacy') ?></a></p>
            <button class="primary" type="submit"><?= $t('send') ?></button>
        </form>
        <?php endif; ?>
        <?php break; case 'privacy': ?>
        <div class="prose"><p><?= $t('privacy_data') ?></p><p><?= $t('privacy_rate') ?></p><p><?= $t('privacy_delete') ?></p>
            <p><a href="<?= $url('contact') ?>"><?= $t('title_contact') ?></a></p></div>
        <?php break; case 'login': ?>
        <form class="contact-form" method="post" action="<?= escape(adminPath('login', $language)) ?>">
            <input type="hidden" name="csrf" value="<?= escape(csrf()) ?>">
            <label for="admin-email"><?= $t('email_field') ?></label><input id="admin-email" type="email" name="email" autocomplete="username" required maxlength="254">
            <label for="admin-password"><?= $t('password_field') ?></label><input id="admin-password" type="password" name="password" autocomplete="current-password" maxlength="1024" required>
            <button class="primary" type="submit"><?= $t('sign_in') ?></button>
        </form>
        <?php break; case 'inbox': ?>
        <form class="admin-bar" method="post" action="<?= escape(adminPath('logout', $language)) ?>"><input type="hidden" name="csrf" value="<?= escape(csrf()) ?>"><button type="submit"><?= $t('sign_out') ?></button></form>
        <?php if (!$data['messages']): ?><p><?= $t('empty_inbox') ?></p><?php endif; ?>
        <?php foreach ($data['messages'] as $message): ?>
        <article class="message panel">
            <h2><?= escape($message['name']) ?></h2>
            <p><?= escape($message['email']) ?> · <?= escape($message['created_at']) ?> UTC</p>
            <p class="message-body"><?= escape($message['body']) ?></p>
            <form method="post" action="<?= escape(adminPath('inbox', $language)) ?>">
                <input type="hidden" name="csrf" value="<?= escape(csrf()) ?>">
                <input type="hidden" name="id" value="<?= escape((string) $message['id']) ?>">
                <button type="submit"><?= $t('delete_message') ?></button>
            </form>
        </article>
        <?php endforeach; ?>
        <?php if ($data['more']): ?>
        <p class="page-link"><a href="<?= escape(adminPath('inbox', $language) . '&before=' . $message['id']) ?>"><?= $t('older') ?></a></p>
        <?php endif; ?>
        <?php break; case 'missing': ?>
        <p><?= $t('not_found') ?></p><p class="page-link"><a href="<?= $url('home') ?>"><?= $t('title_home') ?></a></p>
        <?php break; default: ?>
        <p><?= $t('unavailable') ?></p>
    <?php endswitch; ?>
    </div>
<?php endif; ?>
</main>
<footer class="wrap php-footer">
    <a href="<?= $profileUrl ?>" target="_blank" rel="noopener">GitHub</a>
    <a href="<?= $url('privacy') ?>"><?= $t('title_privacy') ?></a>
</footer>
<?php if (in_array($page, ['home', 'projects'], true)): ?>
<dialog class="preview-dialog" aria-labelledby="preview-title">
    <div class="preview-bar"><h2 id="preview-title"></h2><form method="dialog"><button autofocus><?= $t('close_preview') ?></button></form></div>
    <img src="/assets/folva-preview.webp" alt="" width="390" height="844" loading="lazy">
</dialog>
<?php endif; ?>
</body>
</html>
<?php
}

function projectList(callable $t, string $heading = 'h3'): void
{
    ?>
    <div class="project-list">
        <article class="project-entry folva">
            <div class="project-heading"><<?= $heading ?>>Folva</<?= $heading ?>><p><?= $t('folva_subtitle') ?></p></div>
            <a class="project-preview" href="/assets/folva-preview.webp"><img src="/assets/folva-preview.webp" width="390" height="844" loading="lazy" alt="<?= $t('folva_preview_alt') ?>"><span aria-hidden="true"><?= $t('demo_caption') ?></span></a>
            <div class="project-copy"><p><?= $t('folva_description') ?></p><p class="project-stack">React Native · Expo · TypeScript · SQLite</p><p class="project-role"><?= $t('folva_role') ?></p></div>
        </article>
        <article class="project-entry projecthub">
            <div class="project-heading"><<?= $heading ?>>ProjectHUB</<?= $heading ?>><p><?= $t('projecthub_subtitle') ?></p></div>
            <a class="project-preview" href="/assets/projecthub-preview.webp"><img src="/assets/projecthub-preview.webp" width="390" height="844" loading="lazy" alt="<?= $t('projecthub_preview_alt') ?>"></a>
            <div class="project-copy"><p><?= $t('projecthub_description') ?></p><p class="project-stack">React Native · Expo · TypeScript · Firebase</p></div>
        </article>
    </div>
    <?php
}

function interestItems(callable $t, string $heading = 'h3'): void
{
    ?>
    <section><<?= $heading ?>><?= $t('music') ?></<?= $heading ?>><p><?= $t('genres') ?></p></section>
    <section><<?= $heading ?>><?= $t('hobbies') ?></<?= $heading ?>><p><?= $t('interests') ?></p></section>
    <?php
}
