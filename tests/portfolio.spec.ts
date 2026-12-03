import {test,expect} from '@playwright/test';

test('recruiter-first content and real links',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{level:1})).toContainText('Engineering quality.');
 await expect(page.getByText('40%').first()).toBeVisible();
 await expect(page.getByRole('heading',{name:'Selected engineering work.'})).toBeVisible();
 const github=page.locator('a[href="https://github.com/chinchu12/release-quality-agent"]');
 await expect(github.first()).toHaveAttribute('target','_blank');
 const cv=page.locator('a[download][href="/Reshma_CR_Resume.pdf"]').first();
 await expect(cv).toBeVisible();
 const response=await page.request.get('/Reshma_CR_Resume.pdf');
 expect(response.ok()).toBeTruthy();
 expect(response.headers()['content-type']).toContain('application/pdf');
});

test('navigation reaches content sections',async({page,isMobile})=>{
 await page.goto('/');
 if(isMobile){await page.getByRole('button',{name:'Open menu'}).click()}
 const nav=isMobile?page.getByRole('navigation',{name:'Mobile navigation'}):page.getByRole('navigation',{name:'Main navigation'});
 await nav.getByRole('link',{name:'Projects'}).click();
 await expect(page).toHaveURL(/#projects$/);
 await expect(page.locator('#projects')).toBeVisible();
});

test('both project case studies resolve',async({page})=>{
 for(const path of ['/projects/release-quality-agent','/projects/playwright-ai-quality-framework']){
  await page.goto(path);
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  await expect(page.getByText('What makes it trustworthy.')).toBeVisible();
  await expect(page.getByRole('link',{name:/Explore code/})).toHaveAttribute('href',/github\.com\/chinchu12/);
 }
});

test('lab validates and rejects demonstrations',async({page})=>{
 await page.goto('/#lab');
 const lab=page.locator('.lab-shell');
 await lab.getByRole('button',{name:'Run simulated QA test'}).click();
 await expect(lab.getByText('RETRY APPROVED')).toBeVisible({timeout:10_000});
 await lab.getByRole('button',{name:'Unsafe suggestion'}).click();
 await lab.getByRole('button',{name:'Run simulated QA test'}).click();
 await expect(lab.getByText('SUGGESTION REJECTED')).toBeVisible({timeout:10_000});
});

test('no horizontal overflow at common device widths',async({page})=>{
 for(const width of [360,390,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
  expect(dimensions.scroll,`overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport+1);
 }
});
