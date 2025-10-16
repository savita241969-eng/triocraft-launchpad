<?php
/**
 * The main template file
 */
get_header();
?>

<main id="primary" class="site-main">
    
    <!-- Hero Section -->
    <section id="home" class="hero-section" style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); position: relative; overflow: hidden; padding-top: 80px;">
        <!-- Animated Background -->
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 600px; height: 600px; opacity: 0.1;">
            <div style="position: absolute; width: 200px; height: 200px; border: 3px solid #d4af37; border-radius: 50%; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(0deg); animation: float 6s ease-in-out infinite;"></div>
            <div style="position: absolute; width: 300px; height: 300px; border: 3px solid #d4af37; border-radius: 50%; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(120deg); animation: float 8s ease-in-out infinite;"></div>
            <div style="position: absolute; width: 400px; height: 400px; border: 3px solid #d4af37; border-radius: 50%; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(240deg); animation: float 10s ease-in-out infinite;"></div>
        </div>

        <div class="container" style="position: relative; z-index: 10; text-align: center; padding: 2rem;">
            <h1 class="fade-in-up" style="font-size: 3.5rem; background: linear-gradient(135deg, #d4af37, #f4e5b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 1.5rem; animation-delay: 0.2s;">
                Your Brand. Our Strategy.<br>Real Results.
            </h1>
            <p class="fade-in-up" style="font-size: 1.25rem; color: rgba(255, 255, 255, 0.9); max-width: 600px; margin: 0 auto 2rem; animation-delay: 0.4s;">
                We craft bold ideas, smart strategies, and real digital growth.
            </p>
            <div class="fade-in-up" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; animation-delay: 0.6s;">
                <a href="#contact" class="btn btn-primary">Start Your Journey</a>
                <a href="#portfolio" class="btn btn-secondary">See Our Work</a>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about-section" style="padding: 6rem 0; background: #ffffff; color: #0a0a0a;">
        <div class="container">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;">
                <div style="position: relative; height: 400px;">
                    <div style="position: absolute; width: 150px; height: 150px; border: 4px solid #d4af37; border-radius: 50%; top: 20%; left: 20%; animation: float 6s ease-in-out infinite;"></div>
                    <div style="position: absolute; width: 150px; height: 150px; border: 4px solid #d4af37; border-radius: 50%; top: 30%; left: 40%; animation: float 8s ease-in-out infinite;"></div>
                    <div style="position: absolute; width: 150px; height: 150px; border: 4px solid #d4af37; border-radius: 50%; top: 40%; left: 30%; animation: float 10s ease-in-out infinite;"></div>
                </div>
                <div>
                    <h2 style="color: #d4af37; margin-bottom: 1.5rem;">Who We Are</h2>
                    <p style="margin-bottom: 1rem; line-height: 1.8;">
                        Founded by three visionary friends—<strong>Namita Bajiria, Savita Khandelwal, and Kanta Bhama</strong>—Triocraft Media was born from a shared passion for creativity and digital innovation.
                    </p>
                    <p style="margin-bottom: 1rem; line-height: 1.8;">
                        <strong>Our Mission:</strong> To empower brands with bold ideas, smart strategies, and measurable results.
                    </p>
                    <p style="margin-bottom: 1rem; line-height: 1.8;">
                        <strong>Our Vision:</strong> To be the go-to digital marketing agency that transforms brands into digital powerhouses.
                    </p>
                    <p style="margin-bottom: 2rem; line-height: 1.8;">
                        <strong>Our Values:</strong> Creativity, Transparency, Results, and Collaboration.
                    </p>
                    <a href="#team" class="btn btn-primary">Meet the Team</a>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="services-section" style="padding: 6rem 0; background: #0a0a0a;">
        <div class="container">
            <div style="text-align: center; margin-bottom: 4rem;">
                <h2 style="color: #d4af37; margin-bottom: 1rem;">Our Expertise</h2>
                <p style="color: rgba(255, 255, 255, 0.8); max-width: 600px; margin: 0 auto;">
                    Comprehensive digital marketing solutions tailored to your brand's success.
                </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                <?php
                $services = array(
                    array('title' => 'Social Media Marketing', 'description' => 'Build a strong online presence and engage your audience with strategic social media campaigns.'),
                    array('title' => 'SEO', 'description' => 'Improve your search rankings and drive organic traffic with data-driven SEO strategies.'),
                    array('title' => 'Branding & Design', 'description' => 'Create a memorable brand identity that resonates with your target audience.'),
                    array('title' => 'Content Marketing', 'description' => 'Tell your story with compelling content that converts and builds brand loyalty.'),
                    array('title' => 'PPC Advertising', 'description' => 'Maximize ROI with targeted pay-per-click campaigns that deliver results.'),
                    array('title' => 'Website Development', 'description' => 'Build stunning, high-performance websites that drive conversions and growth.'),
                );

                foreach ($services as $service) :
                ?>
                <div style="background: rgba(212, 175, 55, 0.05); border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 1rem; padding: 2rem; transition: all 0.3s ease; cursor: pointer;" onmouseover="this.style.transform='translateY(-10px)'; this.style.boxShadow='0 20px 40px rgba(212, 175, 55, 0.2)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                    <h3 style="color: #d4af37; margin-bottom: 1rem; font-size: 1.5rem;"><?php echo $service['title']; ?></h3>
                    <p style="color: rgba(255, 255, 255, 0.8); line-height: 1.6;"><?php echo $service['description']; ?></p>
                </div>
                <?php endforeach; ?>
            </div>

            <div style="text-align: center; margin-top: 3rem;">
                <a href="#contact" class="btn btn-primary">Explore All Services</a>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact-section" style="padding: 6rem 0; background: #0a0a0a; border-top: 1px solid rgba(212, 175, 55, 0.2);">
        <div class="container">
            <div style="text-align: center; margin-bottom: 4rem;">
                <h2 style="color: #d4af37; margin-bottom: 1rem;">Let's Build Your Digital Success Story</h2>
                <p style="color: rgba(255, 255, 255, 0.8); max-width: 600px; margin: 0 auto;">
                    Ready to take your brand to the next level? Get in touch with us today.
                </p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem;">
                <!-- Contact Info -->
                <div>
                    <h3 style="color: #d4af37; margin-bottom: 2rem;">Get In Touch</h3>
                    <div style="margin-bottom: 1.5rem;">
                        <strong style="color: #d4af37;">Email:</strong>
                        <p style="color: rgba(255, 255, 255, 0.8); margin: 0.5rem 0 0;">info@triocraftmedia.com</p>
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <strong style="color: #d4af37;">Phone:</strong>
                        <p style="color: rgba(255, 255, 255, 0.8); margin: 0.5rem 0 0;">+1 (555) 123-4567</p>
                    </div>
                    <div>
                        <strong style="color: #d4af37;">Address:</strong>
                        <p style="color: rgba(255, 255, 255, 0.8); margin: 0.5rem 0 0;">123 Business Ave, Suite 100<br>City, State 12345</p>
                    </div>
                </div>

                <!-- Contact Form -->
                <div>
                    <form action="<?php echo esc_url(admin_url('admin-post.php')); ?>" method="post" style="display: flex; flex-direction: column; gap: 1rem;">
                        <input type="hidden" name="action" value="triocraft_contact">
                        <?php wp_nonce_field('triocraft_contact_form', 'triocraft_contact_nonce'); ?>
                        
                        <input type="text" name="name" placeholder="Your Name" required style="padding: 1rem; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 0.5rem; color: #fff;">
                        
                        <input type="email" name="email" placeholder="Your Email" required style="padding: 1rem; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 0.5rem; color: #fff;">
                        
                        <input type="tel" name="phone" placeholder="Phone Number" style="padding: 1rem; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 0.5rem; color: #fff;">
                        
                        <input type="text" name="company" placeholder="Company Name" style="padding: 1rem; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 0.5rem; color: #fff;">
                        
                        <textarea name="message" rows="4" placeholder="Your Message" required style="padding: 1rem; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 0.5rem; color: #fff; resize: vertical;"></textarea>
                        
                        <button type="submit" name="triocraft_contact_submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    </section>

</main>

<?php
get_footer();
?>
