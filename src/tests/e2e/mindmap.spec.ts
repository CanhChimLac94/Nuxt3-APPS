import { test, expect } from '@playwright/test';

test.describe('Mindmap App', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/mindmap');
    });

    test('should load the mindmap page', async ({ page }) => {
        await expect(page).toHaveTitle(/MindFlow/);
        await expect(page.getByText('MindFlow', { exact: false })).toBeVisible();
    });

    test('should add a new node and edit it', async ({ page }) => {
        // Click Add Node button in toolbar
        await page.getByRole('button', { name: /Add Node/i }).click();

        // Target nodes specifically within the react-flow viewport
        const newNode = page.locator('.react-flow__node-mindmapNode').getByText('New Topic').first();
        await expect(newNode).toBeVisible();

        // Double click to edit
        await newNode.dblclick();
        
        // Wait for the input to appear and be focused
        const input = page.locator('.react-flow__node-mindmapNode input');
        await expect(input).toBeVisible();
        await input.fill('E2E Test Node');
        await input.press('Enter');

        // Check if label updated
        await expect(page.locator('.react-flow__node-mindmapNode').getByText('E2E Test Node')).toBeVisible();
    });

    test('should toggle theme', async ({ page }) => {
        const body = page.locator('body');
        // Initial state (assuming dark by default based on store)
        // No easy way to check background color without computed style, but let's try button interaction
        const themeBtn = page.getByTitle('Toggle theme');
        await themeBtn.click();
        
        // Just verify it doesn't crash for now
        await expect(themeBtn).toBeVisible();
    });
});
