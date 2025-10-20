import * as playwright from '@playwright/test';
// Fix: Import Buffer to provide type definitions and prevent "Cannot find name 'Buffer'" error.
import { Buffer } from 'buffer';

playwright.test('Core user flow: Image upload, prompt generation, and download', async ({ page }) => {
  // 1. Navigate to the application
  await page.goto('/');
  await playwright.expect(page).toHaveTitle(/AI Prompt Vision/);

  // 2. Upload an image
  // Create a dummy 1x1 red pixel PNG to upload
  const redPixelBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAwAB/epv2AAAAABJRU5ErkJggg==';
  const imageBuffer = Buffer.from(redPixelBase64, 'base64');
  
  const fileChooserPromise = page.waitForEvent('filechooser');
  await page.locator('text=Click to upload').click();
  const fileChooser = await fileChooserPromise;
  await fileChooser.setFiles({
    name: 'test.png',
    mimeType: 'image/png',
    buffer: imageBuffer,
  });

  // 3. Verify image preview is visible
  await playwright.expect(page.locator('img[alt="Preview"]')).toBeVisible({ timeout: 10000 });
  await playwright.expect(page.locator('text=test.png')).toBeVisible();

  // 4. Set prompt options
  await page.getByLabel('Subject (Optional)').fill('A majestic lion');
  await page.getByRole('button', { name: 'Artistic' }).click();
  await page.getByLabel('Negative Prompt (Optional)').fill('blurry, cartoon');

  // 5. Click the Generate button and wait for the response
  // Using getByRole for the main generate button
  const generateButton = page.getByRole('button', { name: 'Generate Prompt' });
  await playwright.expect(generateButton).toBeEnabled();
  await generateButton.click();

  // 6. Verify loading state and final prompt
  await playwright.expect(page.locator('text=Generating...')).toBeVisible();
  // Wait for the result to appear by checking for the prompt text's container
  const generatedPromptArea = page.locator('.whitespace-pre-wrap');
  await playwright.expect(generatedPromptArea).toBeVisible({ timeout: 30000 }); // Generous timeout for API call
  await playwright.expect(generatedPromptArea).not.toBeEmpty();
  const promptText = await generatedPromptArea.innerText();
  playwright.expect(promptText).toContain('lion'); // Check if the subject is in the prompt

  // 7. Download the prompt
  const downloadPromise = page.waitForEvent('download');
  await page.getByLabel('Download prompt').click();
  const download = await downloadPromise;

  // 8. Verify the downloaded file
  playwright.expect(download.suggestedFilename()).toBe('generated-prompt.txt');
  const downloadedContent = (await download.createReadStream())?.read().toString();
  playwright.expect(downloadedContent).toContain('lion');
});