from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("http://localhost:5173")
    page.wait_for_timeout(3000)  # Wait for the game to load and some obstacles to spawn
    page.screenshot(path="game-screenshot.png")
    browser.close()

with sync_playwright() as playwright:
    run(playwright)