<?php
/**
 * Triocraft Media Theme Functions
 */

// Theme Setup
function triocraft_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    
    // Register Navigation Menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'triocraft'),
        'footer' => __('Footer Menu', 'triocraft'),
    ));
}
add_action('after_setup_theme', 'triocraft_setup');

// Enqueue Styles and Scripts
function triocraft_scripts() {
    // Google Fonts
    wp_enqueue_style('triocraft-fonts', 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap', array(), null);
    
    // Main Stylesheet
    wp_enqueue_style('triocraft-style', get_stylesheet_uri(), array(), '1.0.0');
    
    // Custom Scripts
    wp_enqueue_script('triocraft-script', get_template_directory_uri() . '/js/main.js', array('jquery'), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'triocraft_scripts');

// Register Widget Areas
function triocraft_widgets_init() {
    register_sidebar(array(
        'name'          => __('Sidebar', 'triocraft'),
        'id'            => 'sidebar-1',
        'description'   => __('Add widgets here to appear in your sidebar.', 'triocraft'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
}
add_action('widgets_init', 'triocraft_widgets_init');

// Custom Post Types
function triocraft_custom_post_types() {
    // Portfolio Post Type
    register_post_type('portfolio', array(
        'labels' => array(
            'name' => __('Portfolio', 'triocraft'),
            'singular_name' => __('Portfolio Item', 'triocraft'),
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-portfolio',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'portfolio'),
    ));
    
    // Testimonials Post Type
    register_post_type('testimonial', array(
        'labels' => array(
            'name' => __('Testimonials', 'triocraft'),
            'singular_name' => __('Testimonial', 'triocraft'),
        ),
        'public' => true,
        'has_archive' => false,
        'menu_icon' => 'dashicons-star-filled',
        'supports' => array('title', 'editor', 'thumbnail'),
    ));
    
    // Services Post Type
    register_post_type('service', array(
        'labels' => array(
            'name' => __('Services', 'triocraft'),
            'singular_name' => __('Service', 'triocraft'),
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-admin-tools',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'rewrite' => array('slug' => 'services'),
    ));
}
add_action('init', 'triocraft_custom_post_types');

// Custom Excerpt Length
function triocraft_excerpt_length($length) {
    return 30;
}
add_filter('excerpt_length', 'triocraft_excerpt_length');

// Contact Form Handler
function triocraft_handle_contact_form() {
    if (isset($_POST['triocraft_contact_submit'])) {
        // Verify nonce
        if (!isset($_POST['triocraft_contact_nonce']) || !wp_verify_nonce($_POST['triocraft_contact_nonce'], 'triocraft_contact_form')) {
            wp_die('Security check failed');
        }
        
        // Sanitize form data
        $name = sanitize_text_field($_POST['name']);
        $email = sanitize_email($_POST['email']);
        $phone = sanitize_text_field($_POST['phone']);
        $company = sanitize_text_field($_POST['company']);
        $message = sanitize_textarea_field($_POST['message']);
        
        // Send email
        $to = get_option('admin_email');
        $subject = 'New Contact Form Submission from ' . $name;
        $body = "Name: $name\nEmail: $email\nPhone: $phone\nCompany: $company\n\nMessage:\n$message";
        $headers = array('Content-Type: text/plain; charset=UTF-8', 'From: ' . $name . ' <' . $email . '>');
        
        wp_mail($to, $subject, $body, $headers);
        
        // Redirect with success message
        wp_redirect(add_query_arg('contact', 'success', home_url('/#contact')));
        exit;
    }
}
add_action('admin_post_nopriv_triocraft_contact', 'triocraft_handle_contact_form');
add_action('admin_post_triocraft_contact', 'triocraft_handle_contact_form');
?>
