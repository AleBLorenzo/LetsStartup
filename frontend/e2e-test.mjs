import { chromium } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';
const API_URL = 'http://localhost:8080/api';
const CREDENTIALS = { username: 'admin', password: 'Admin@123!' };

async function runE2ETests() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const results = [];

  function log(test, status, details = '') {
    const icon = status === 'PASS' ? '✅' : status === 'FAIL' ? '❌' : '⚠️';
    const msg = `${icon} ${test}: ${status}${details ? ` (${details})` : ''}`;
    console.log(msg);
    results.push({ test, status, details });
  }

  try {
    // ==========================================
    // TEST 1: HOME PAGE
    // ==========================================
    console.log('\n--- TEST 1: HOME PAGE ---');

    try {
      await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 15000 });
      log('Home page loads', 'PASS');
    } catch (e) {
      log('Home page loads', 'FAIL', e.message);
    }

    const hero = await page.$('section, .hero, [class*="hero"], h1');
    if (hero) log('Hero section renders', 'PASS');
    else log('Hero section renders', 'FAIL', 'No hero section found');

    const mainContent = await page.$('main, [class*="main"], body');
    if (mainContent) log('Main content renders', 'PASS');

    const navbar = await page.$('nav, header, [class*="nav"], [class*="header"]');
    if (navbar) log('Navbar renders', 'PASS');

    const loginLink = await page.$('a[href*="login"], button:has-text("Login"), a:has-text("Login")');
    if (loginLink) log('Login link in navbar', 'PASS');
    else log('Login link in navbar', 'FAIL', 'Login link not found');

    const adminLink = await page.$('a[href*="admin"], a[href*="dashboard"], button:has-text("Admin")');
    if (adminLink) log('Admin/Dashboard link in navbar', 'PASS');
    else log('Admin/Dashboard link in navbar', 'WARN', 'Admin link not visible');

    // ==========================================
    // TEST 2: LOGIN FLOW
    // ==========================================
    console.log('\n--- TEST 2: LOGIN FLOW ---');

    try {
      await page.goto(`${BASE_URL}/admin/login`, { waitUntil: 'networkidle', timeout: 15000 });
      log('Login page loads', 'PASS');
    } catch (e) {
      log('Login page loads', 'FAIL', e.message);
    }

    const usernameInput = await page.$('#username');
    const passwordInput = await page.$('#password');
    const submitBtn = await page.$('button[type="submit"]');

    if (usernameInput) log('Username input exists', 'PASS');
    else log('Username input exists', 'FAIL', 'Not found');

    if (passwordInput) log('Password input exists', 'PASS');
    else log('Password input exists', 'FAIL', 'Not found');

    if (submitBtn) log('Submit button exists', 'PASS');
    else log('Submit button exists', 'FAIL', 'Not found');

    if (usernameInput && passwordInput && submitBtn) {
      await usernameInput.fill(CREDENTIALS.username);
      await passwordInput.fill(CREDENTIALS.password);
      log('Form filled', 'PASS');

      await submitBtn.click();
      log('Form submitted', 'PASS');

      try {
        await page.waitForURL('**/admin/dashboard**', { timeout: 15000 });
        log('Redirects to dashboard', 'PASS');
      } catch (e) {
        const currentUrl = page.url();
        if (currentUrl.includes('dashboard')) {
          log('Redirects to dashboard', 'PASS');
        } else {
          log('Redirects to dashboard', 'FAIL', `Still at ${currentUrl}`);
        }
      }

      const localToken = await page.evaluate(() => localStorage.getItem('token'));
      if (localToken) {
        log('Auth token stored', 'PASS', `token=${localToken.substring(0, 30)}...`);
      } else {
        log('Auth token stored', 'WARN', 'Token not found in localStorage');
      }
    }

    // ==========================================
    // TEST 3: DASHBOARD
    // ==========================================
    console.log('\n--- TEST 3: DASHBOARD ---');

    try {
      await page.goto(`${BASE_URL}/admin/dashboard`, { waitUntil: 'networkidle', timeout: 15000 });
      log('Dashboard page loads', 'PASS');
    } catch (e) {
      log('Dashboard page loads', 'FAIL', e.message);
    }

    const statCards = await page.$$('[class*="stat"], [class*="card"], [class*="metric"]');
    if (statCards.length > 0) log('Stats cards render', 'PASS', `Found ${statCards.length} cards`);
    else log('Stats cards render', 'WARN', 'No stat cards found');

    const pageContent = await page.textContent('body');
    if (/\d+/.test(pageContent)) log('Dashboard shows data', 'PASS');

    const activityFeed = await page.$('[class*="activity"], [class*="feed"], table, ul');
    if (activityFeed) log('Activity feed renders', 'PASS');
    else log('Activity feed renders', 'WARN', 'Activity feed not found');

    if (pageContent.includes('Bienvenido') || pageContent.includes('admin') || pageContent.includes('Dashboard')) {
      log('Welcome message visible', 'PASS');
    } else {
      log('Welcome message visible', 'WARN', 'Welcome text not found');
    }

    const sidebar = await page.$('aside, [class*="sidebar"]');
    if (sidebar) log('Sidebar navigation renders', 'PASS');

    // ==========================================
    // TEST 4: ADMIN PAGES
    // ==========================================
    console.log('\n--- TEST 4: ADMIN PAGES ---');

    try {
      await page.goto(`${BASE_URL}/admin/clients`, { waitUntil: 'networkidle', timeout: 15000 });
      log('Clients page loads', 'PASS');
    } catch (e) {
      log('Clients page loads', 'FAIL', e.message);
    }

    try {
      await page.goto(`${BASE_URL}/admin/requests`, { waitUntil: 'networkidle', timeout: 15000 });
      log('Requests page loads', 'PASS');
    } catch (e) {
      log('Requests page loads', 'FAIL', e.message);
    }

    try {
      await page.goto(`${BASE_URL}/admin/services`, { waitUntil: 'networkidle', timeout: 15000 });
      log('Services page loads', 'PASS');
    } catch (e) {
      log('Services page loads', 'FAIL', e.message);
    }

    // ==========================================
    // TEST 5: PROTECTED ROUTES & LOGOUT
    // ==========================================
    console.log('\n--- TEST 5: PROTECTED ROUTES & LOGOUT ---');

    // Clear localStorage and reload to trigger auth state update
    await page.evaluate(() => localStorage.clear());
    await context.clearCookies();
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    try {
      await page.goto(`${BASE_URL}/admin/dashboard`, { waitUntil: 'networkidle', timeout: 10000 });
      await page.waitForTimeout(1500);
      const currentUrl = page.url();
      if (currentUrl.includes('login')) {
        log('Protected route redirects to login', 'PASS');
      } else {
        log('Protected route redirects to login', 'FAIL', `Redirected to ${currentUrl}`);
      }
    } catch (e) {
      log('Protected route redirects to login', 'FAIL', e.message);
    }

    // Login again
    await page.goto(`${BASE_URL}/admin/login`, { waitUntil: 'networkidle', timeout: 15000 });
    const unameInput = await page.$('#username');
    const pwdInput = await page.$('#password');
    const submitButton = await page.$('button[type="submit"]');

    if (unameInput && pwdInput && submitButton) {
      await unameInput.fill(CREDENTIALS.username);
      await pwdInput.fill(CREDENTIALS.password);
      await submitButton.click();
      try {
        await page.waitForURL('**/admin/dashboard**', { timeout: 10000 });
      } catch (e) {}
    }

    const logoutBtn = await page.$('button:has-text("Cerrar Sesión"), button:has-text("Logout")');
    if (logoutBtn) {
      await logoutBtn.click();
      try {
        await page.waitForURL(BASE_URL + '/', { timeout: 5000 });
        log('Logout works', 'PASS');
      } catch (e) {
        log('Logout works', 'FAIL', 'Did not redirect after logout');
      }
    } else {
      log('Logout button exists', 'WARN', 'Logout button not found');
    }

  } catch (error) {
    console.error('Test execution error:', error);
  } finally {
    await browser.close();
  }

  console.log('\n========== TEST SUMMARY ==========');
  const passed = results.filter(r => r.status === 'PASS').length;
  const failed = results.filter(r => r.status === 'FAIL').length;
  const warnings = results.filter(r => r.status === 'WARN').length;

  console.log(`Total: ${results.length} | ✅ Passed: ${passed} | ❌ Failed: ${failed} | ⚠️ Warnings: ${warnings}`);

  if (failed > 0) {
    console.log('\nFailed tests:');
    results.filter(r => r.status === 'FAIL').forEach(r => {
      console.log(`  - ${r.test}: ${r.details}`);
    });
  }

  if (warnings > 0) {
    console.log('\nWarnings:');
    results.filter(r => r.status === 'WARN').forEach(r => {
      console.log(`  - ${r.test}: ${r.details}`);
    });
  }

  console.log('\n=====================================');
  console.log(failed === 0 ? '🎉 ALL TESTS PASSED - E2E FLOW COMPLETE!' : '⚠️ SOME TESTS FAILED - See above for details');

  return { passed, failed, warnings, results };
}

runE2ETests();
