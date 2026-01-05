const fs = require('fs');
const path = 'app/page.tsx';
const absolutePath = 'c:\\Users\\mfaze\\Desktop\\autogloss-main\\autogloss-main\\app\\page.tsx';

try {
    let content = fs.readFileSync(absolutePath, 'utf8');

    // Fix malformed tags
    content = content.replace(/<\/section >/g, '</section>');
    content = content.replace(/< section/g, '<section');
    content = content.replace(/< div/g, '<div');
    content = content.replace(/<\/div >/g, '</div>');
    content = content.replace(/< CTASection \/>/g, '<CTASection />');

    // Fix specific malformed comments/lines if needed
    content = content.replace(/{ \/\* Transformation Gallery \*\/ }/g, '{/* Transformation Gallery */}');
    content = content.replace(/{ \/\* Why Choose AutoGloss - Guide-Focused \*\/ }/g, '{/* Why Choose AutoGloss - Guide-Focused */}');
    content = content.replace(/{ \/\* Trust Badges Section \*\/ }/g, '{/* Trust Badges Section */}');
    content = content.replace(/{ \/\* How It Works \*\/ }/g, '{/* How It Works */}');
    content = content.replace(/{ \/\* Background Pattern \*\/ }/g, '{/* Background Pattern */}');
    content = content.replace(/{ \/\* Testimonials \*\/ }/g, '{/* Testimonials */}');
    content = content.replace(/{ \/\* Service Areas \*\/ }/g, '{/* Service Areas */}');
    content = content.replace(/{ \/\* FAQ Section \*\/ }/g, '{/* FAQ Section */}');
    content = content.replace(/{ \/\* CTA Section \*\/ }/g, '{/* CTA Section */}');

    // Remove extra brace at line 1105 (approx)
    // Look for the specific pattern of double braces in the map
    //     ))
    //   }
    //   }
    //       </div>
    content = content.replace(/\)\)\s*\n\s*}\s*\n\s*}\s*\n\s*<\/div>/, '))\n  }\n      </div>');

    fs.writeFileSync(absolutePath, content);
    console.log('Successfully repaired app/page.tsx');
} catch (err) {
    console.error('Error repairing file:', err);
}
