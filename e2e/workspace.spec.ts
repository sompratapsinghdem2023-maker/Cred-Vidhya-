import { test, expect } from '@playwright/test';

test('onboarding, payroll, application, verification, offer, repayment and employment continuity', async ({page})=>{
  await page.goto('/workspace');
  await page.getByRole('button',{name:'Start employer onboarding'}).click();
  await expect(page.getByRole('heading',{name:'Tell us about the company.'})).toBeVisible();
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByRole('button',{name:'Continue'}).click();
  await page.getByRole('button',{name:'Complete simulated verification'}).click();
  await page.getByRole('button',{name:'Use built-in sample'}).click();
  await page.getByRole('button',{name:'Preview records'}).click();
  await expect(page.getByText('2 records · 0 need attention')).toBeVisible();
  await page.getByRole('button',{name:'Confirm and activate workspace'}).click();
  await expect(page.getByText(/2 records imported from/)).toBeVisible();
  await page.getByRole('button',{name:'Employee',exact:true}).click();
  await page.getByRole('button',{name:'Explore financing',exact:true}).click();
  for(let i=0;i<3;i++)await page.getByRole('button',{name:'Continue'}).click();
  await page.getByRole('button',{name:'Submit simulation'}).click();
  await expect(page.getByRole('heading',{name:'Needs employment confirmation'})).toBeVisible();
  await page.getByRole('button',{name:'Employer',exact:true}).click();
  await page.getByRole('button',{name:/Notifications/}).click();
  await page.getByText('Application submitted',{exact:true}).locator('..').locator('..').getByRole('button',{name:'Open'}).click();
  await expect(page.getByRole('heading',{name:'Rahul Sharma'})).toBeVisible();
  await page.getByRole('button',{name:'Confirm employment'}).click();
  await page.getByRole('button',{name:'Employee',exact:true}).click();
  await page.getByRole('button',{name:'Applications',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Under review'})).toBeVisible();
  await page.getByRole('button',{name:'View fictional assessment'}).click();
  await expect(page.getByRole('heading',{name:'Offer available'})).toBeVisible();
  await page.getByRole('button',{name:'View details'}).click();
  await page.getByRole('button',{name:'Accept simulated offer'}).click();
  await expect(page.getByText('Offer accepted in the simulation. No money was transferred.')).toBeVisible();
  await page.getByRole('button',{name:'Repayments',exact:true}).click();
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:'Simulate next repayment'}).click();
  await expect(page.getByText('₹17,907.80').first()).toBeVisible();
  await page.getByRole('button',{name:'Employer',exact:true}).click();
  await page.getByRole('button',{name:'Repayment reconciliation'}).click();
  await expect(page.getByText('Simulated · reconciled').first()).toBeVisible();
  await page.getByRole('button',{name:'Employees',exact:true}).click();
  await page.getByRole('textbox',{name:'Search employees'}).fill('SP001');
  await page.getByRole('button',{name:'Details'}).click();
  await page.getByLabel('Employment status').selectOption('Resigned');
  await expect(page.getByText(/no accelerated repayment or automatic settlement deduction is made/i).last()).toBeVisible();
  await page.getByRole('button',{name:'Close',exact:true}).click();
  await page.getByRole('button',{name:'Employee',exact:true}).click();
  await expect(page.getByText(/transition to direct borrower repayment/i)).toBeVisible();
});

test('invitation activation, consent and Hindi language',async({page})=>{
  await page.goto('/workspace');await page.getByRole('button',{name:'Enter configured company'}).click();
  await page.getByRole('button',{name:'Employees',exact:true}).click();
  await page.getByRole('textbox',{name:'Search employees'}).fill('SP006');await page.getByRole('button',{name:'Details'}).click();
  await page.getByRole('button',{name:'Create simulated invitation'}).click();await page.getByRole('button',{name:'Open employee activation'}).click();
  await page.getByLabel('Language / भाषा').selectOption('hi');
  for(let i=0;i<4;i++)await page.getByRole('button',{name:'Continue'}).click();
  await page.getByRole('button',{name:'Activate Financial Passport'}).click();
  await expect(page.getByText('Priya Das').first()).toBeVisible();
  await expect(page.getByRole('heading',{name:'आपकी कहानी, आपके हाथों में।'})).toBeVisible();
});


test('presentation scenario, alternative amount, consent and reset',async({page})=>{
  await page.goto('/workspace');
  await page.getByRole('button',{name:'Presentation mode'}).click();
  await page.getByRole('button',{name:'Explore a lower amount'}).click();
  await page.getByRole('button',{name:'Continue'}).click();
  await expect(page.getByText(/exceeds the demonstration limit/i)).toBeVisible();
  await page.getByRole('button',{name:'Use a lower amount'}).click();
  await expect(page.getByText(/exceeds the demonstration limit/i)).not.toBeVisible();
  await page.getByRole('button',{name:'Financial Passport',exact:true}).click();
  await page.getByRole('button',{name:'Revoke all'}).click();
  await expect(page.getByText('Simulated consent revoked.')).toBeVisible();
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  await expect(page.getByRole('heading',{name:/Built around the work you do/})).toBeVisible();
  await page.getByRole('button',{name:'Enter employee workspace'}).click();
  await page.getByRole('button',{name:'Explore financing',exact:true}).click();
  await expect(page.getByLabel(/Amount/)).toHaveValue('20000');
});

test('validation, refresh persistence, consent withdrawal and employer privacy',async({page})=>{
  await page.goto('/workspace');await page.getByRole('button',{name:'Enter configured company'}).click();
  await page.getByRole('button',{name:'Payroll',exact:true}).click();await page.getByRole('button',{name:'Use built-in sample'}).click();await page.getByRole('button',{name:'Preview records'}).click();
  await page.getByLabel('Row 1 salary').fill('-1');await expect(page.getByText('Check department, salary, tenure and status').first()).toBeVisible();await expect(page.getByRole('button',{name:'Confirm and activate workspace'})).toBeDisabled();
  await page.getByLabel('Row 1 salary').fill('25000');await page.getByRole('button',{name:'Confirm and activate workspace'}).click();
  await page.reload();await page.getByRole('button',{name:'Enter configured company'}).click();await expect(page.getByText('51 of 62 salary records verified')).toBeVisible();
  await page.getByRole('button',{name:'Employee',exact:true}).click();await page.getByRole('button',{name:'Explore financing',exact:true}).click();for(let i=0;i<3;i++)await page.getByRole('button',{name:'Continue'}).click();await page.getByRole('button',{name:'Submit simulation'}).click();
  await page.getByRole('button',{name:'Financial Passport',exact:true}).click();await page.getByRole('button',{name:'Revoke all'}).click();
  await page.getByRole('button',{name:'Employer',exact:true}).click();await page.getByRole('button',{name:'Verification requests'}).click();await expect(page.getByText('Medical expenses')).toHaveCount(0);await page.getByRole('button',{name:'Confirm employment'}).click();
  await page.getByRole('button',{name:'Employee',exact:true}).click();await page.getByRole('button',{name:'Applications',exact:true}).click();await page.getByRole('button',{name:'View fictional assessment'}).click();await expect(page.getByRole('heading',{name:'Additional information required'})).toBeVisible();
});

test('direct routes render without horizontal overflow at desktop, tablet and mobile sizes',async({page})=>{
  for(const [width,height] of [[1440,900],[768,1024],[390,844]]){
    await page.setViewportSize({width,height});
    for(const route of ['/','/solutions/employers','/solutions/employees','/solutions/education','/solutions/lenders','/demo','/workspace']){
      const response=await page.goto(route);expect(response?.status(),`${route} at ${width}`).toBe(200);await expect(page.locator('h1').first()).toBeVisible();
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(overflow,`${route} at ${width}`).toBeLessThanOrEqual(1);
    }
  }
});

test('mobile workspace navigation and direct assets',async({page,request})=>{
  await page.setViewportSize({width:390,height:844});
  const logo=await request.get('/mark.svg');expect(logo.status()).toBe(200);expect(logo.headers()['content-type']).toContain('image/svg');
  await page.goto('/workspace');await page.getByRole('button',{name:'Enter configured company'}).click();
  await page.getByLabel('Workspace',{exact:false}).selectOption('employees');await expect(page.getByRole('heading',{name:'Employees',exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Switch to employee'}).click();await expect(page.getByRole('heading',{name:'Hello, Rahul.'})).toBeVisible();
  await page.getByLabel('Workspace',{exact:false}).selectOption('passport');await expect(page.getByRole('heading',{name:'Your story, in your hands.'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});
