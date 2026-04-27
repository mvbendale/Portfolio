const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const dir = 'screenshots_for_submission';
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }

  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Set a clean desktop viewport
  await page.setViewport({ width: 1440, height: 900 });
  
  console.log('Navigating to your local server...');
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  
  // Sections to capture
  const sections = ['hero', 'about', 'skills', 'projects', 'education', 'resume', 'contact'];
  
  console.log('\n📸 Capturing Dark Mode (Desktop)...');
  for (const id of sections) {
    const element = await page.$(`#${id}`);
    if (element) {
      // Scroll into view to trigger any final animations
      await page.evaluate((el) => el.scrollIntoView(), element);
      await new Promise(r => setTimeout(r, 600)); // wait for smooth scroll & animations
      
      await element.screenshot({ path: `${dir}/1_desktop_dark_${id}.png` });
      console.log(`  ✓ Captured ${id}`);
    }
  }

  console.log('\n📸 Toggling Light Mode...');
  // Find the theme toggle by ID and click it
  await page.click('#theme-toggle');
  await new Promise(r => setTimeout(r, 800)); // Wait for transition

  console.log('\n📸 Capturing Light Mode (Desktop)...');
  for (const id of sections) {
    const element = await page.$(`#${id}`);
    if (element) {
      await page.evaluate((el) => el.scrollIntoView(), element);
      await new Promise(r => setTimeout(r, 600));
      
      await element.screenshot({ path: `${dir}/2_desktop_light_${id}.png` });
      console.log(`  ✓ Captured ${id}`);
    }
  }

  console.log('\n📸 Switching to Mobile View (iPhone 14 Pro)...');
  await page.setViewport({ width: 393, height: 852, isMobile: true, hasTouch: true });
  // Reload to ensure mobile layout resets cleanly
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  console.log('\n📸 Capturing Dark Mode (Mobile)...');
  for (const id of sections) {
    const element = await page.$(`#${id}`);
    if (element) {
      await page.evaluate((el) => el.scrollIntoView(), element);
      await new Promise(r => setTimeout(r, 600));
      
      await element.screenshot({ path: `${dir}/3_mobile_dark_${id}.png` });
      console.log(`  ✓ Captured ${id}`);
    }
  }

  await browser.close();
  console.log(`\n🎉 All done! Check the '${dir}' folder in your project.`);
})();
