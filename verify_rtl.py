from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        # Wait for server to be ready
        try:
            page.goto("http://localhost:4321", timeout=10000)
        except:
            print("Retrying connection...")
            time.sleep(5)
            page.goto("http://localhost:4321")

        # Home page
        page.screenshot(path="rtl_home.png", full_page=True)
        print("Captured rtl_home.png")

        # Articles page
        page.goto("http://localhost:4321/articles")
        page.screenshot(path="rtl_articles.png", full_page=True)
        print("Captured rtl_articles.png")

        browser.close()

if __name__ == "__main__":
    run()
