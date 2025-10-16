<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="<?php bloginfo('description'); ?>">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header" style="position: fixed; top: 0; left: 0; right: 0; z-index: 50; background: rgba(10, 10, 10, 0.95); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(212, 175, 55, 0.2);">
    <div class="container" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.5rem;">
        <!-- Logo -->
        <div class="site-branding" style="display: flex; align-items: center; gap: 0.5rem;">
            <?php if (has_custom_logo()) : ?>
                <?php the_custom_logo(); ?>
            <?php else : ?>
                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #d4af37, #b8941f); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    <span style="color: #0a0a0a; font-weight: bold; font-size: 1.25rem;">T</span>
                </div>
            <?php endif; ?>
            <span style="color: #d4af37; font-weight: bold; font-size: 1.25rem; font-family: 'Poppins', sans-serif;">
                <?php bloginfo('name'); ?>
            </span>
        </div>

        <!-- Desktop Navigation -->
        <nav class="main-navigation desktop-nav" style="display: none;">
            <?php
            wp_nav_menu(array(
                'theme_location' => 'primary',
                'container' => false,
                'menu_class' => 'primary-menu',
                'fallback_cb' => 'triocraft_default_menu',
            ));
            ?>
        </nav>

        <!-- CTA Button -->
        <div class="header-cta desktop-only" style="display: none;">
            <a href="#contact" class="btn btn-secondary">Get a Free Consultation</a>
        </div>

        <!-- Mobile Menu Button -->
        <button class="mobile-menu-toggle" id="mobile-menu-toggle" style="background: none; border: none; color: #d4af37; cursor: pointer; display: block;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
        </button>
    </div>

    <!-- Mobile Menu -->
    <div class="mobile-menu" id="mobile-menu" style="display: none; background: #0a0a0a; border-bottom: 1px solid rgba(212, 175, 55, 0.2);">
        <div class="container" style="padding: 1rem 1.5rem;">
            <nav>
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'container' => false,
                    'menu_class' => 'mobile-menu-list',
                    'fallback_cb' => 'triocraft_default_menu',
                ));
                ?>
            </nav>
            <a href="#contact" class="btn btn-secondary" style="margin-top: 1rem; display: block; text-align: center;">Get a Free Consultation</a>
        </div>
    </div>
</header>

<style>
@media (min-width: 1024px) {
    .desktop-nav, .desktop-only { display: flex !important; }
    .mobile-menu-toggle { display: none !important; }
}

.primary-menu, .mobile-menu-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    gap: 2rem;
}

.mobile-menu-list {
    flex-direction: column;
    gap: 1rem;
}

.primary-menu a, .mobile-menu-list a {
    color: #ffffff;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

.primary-menu a:hover, .mobile-menu-list a:hover {
    color: #d4af37;
}
</style>

<?php
// Default menu fallback
function triocraft_default_menu() {
    echo '<ul class="primary-menu">';
    echo '<li><a href="#home">Home</a></li>';
    echo '<li><a href="#about">About Us</a></li>';
    echo '<li><a href="#services">Services</a></li>';
    echo '<li><a href="#portfolio">Portfolio</a></li>';
    echo '<li><a href="#blog">Blog</a></li>';
    echo '<li><a href="#contact">Contact</a></li>';
    echo '</ul>';
}
?>
