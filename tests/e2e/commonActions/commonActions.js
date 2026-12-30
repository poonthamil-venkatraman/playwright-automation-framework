import { expect } from "@playwright/test";

class CommonActions {
    constructor(page) {
        this.page = page;
    }

    async click(selector, waitForNavigation = false, pageLoadWait = false) {
        if (waitForNavigation) {
            const currentUrl = await this.page.url();
            const [response] = await Promise.all([
                this.page.waitForNavigation({
                    waitUntil: "load",
                    timeout: 60000
                }),
                this.page.click(selector),
            ]);
            const newUrl = this.page.url();
            expect(newUrl).not.toBe(currentUrl);
        } else {
            await this.page.click(selector);
            if (pageLoadWait) {
                await this.page.waitForLoadState("domcontentloaded");
            }
        }
    }

    async clickAtPosition(x, y) {
        await this.page.mouse.click(x, y);
    }

    async findAllElements(selector) {
        return await this.page.locator(selector).all();
    }

    async doubleClick(selector) {
        await this.page.dblclick(selector);
    }

    async rightClick(selector) {
        await this.page.click(selector, { button: "right" });
    }

    async hover(selector) {
        await this.page.hover(selector);
    }

    async dragAndDrop(source, target) {
        await this.page.dragAndDrop(source, target);
    }

    async getFirstLocator(selector) {
        return this.page.locator(selector).first();
    }

    async scroll(x, y) {
        await this.page.evaluate(({ x, y }) => window.scrollTo(x, y), { x, y });
    }

    async scrollToElement(selector) {
        const element = await this.page.locator(selector);
        await element.scrollIntoViewIfNeeded();
    }

    async scrollToTop() {
        await this.page.evaluate(() => window.scrollTo(0, 0));
    }

    async scrollSectionToTop(selector) {
        await this.page.locator(selector).evaluate((section) => {
            section.scrollTo(0, 0);
        });
    }

    async scrollSection(selector) {
        await this.page.locator(selector).evaluate((section) => {
            section.scrollBy(0, 500);
        });
    }

    async scrollTillElementFoundInSection(elementLocator, sectionLocator) {
        while (!(await this.isElementVisibleInViewPort(elementLocator))) {
            await this.scrollSection(sectionLocator);
        }
    }

    async enterText(selector, text) {
        await this.page.fill(selector, text);
    }

    async clickAndEnterText(selector, text) {
        await this.click(selector);
        await this.page.fill(selector, text);
    }

    async typeText(selector, text) {
        await this.page.type(selector, text);
    }

    async clearText(selector) {
        await this.page.fill(selector, "");
    }

    async selectDropdown(selector, value) {
        await this.page.selectOption(selector, value);
    }

    async checkCheckbox(selector) {
        await this.page.check(selector);
    }

    async uncheckCheckbox(selector) {
        await this.page.uncheck(selector);
    }

    async selectRadioButton(selector) {
        await this.page.check(selector);
    }

    async submitForm(selector) {
        await this.page.press(selector, "Enter");
    }

    async uploadFile(selector, filePath) {
        await this.page.setInputFiles(selector, filePath);
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async goBack() {
        await this.page.goBack();
    }

    async pause() {
        await this.page.pause();
    }

    async goForward() {
        await this.page.goForward();
    }

    async refreshPage() {
        await this.page.reload();
    }

    async hardReloadHomePage() {
        await this.navigateTo('/');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async waitForElement(selector) {
        await this.page.waitForSelector(selector);
    }

    async getText(selector) {
        return await this.page.textContent(selector);
    }

    async getAttribute(selector, attributeName) {
        return await this.page.getAttribute(selector, attributeName);
    }

    async isElementVisible(selector) {
        return await this.page.isVisible(selector);
    }

    async isElementNotVisible(selector) {
        const element = this.page.locator(selector);
        return expect(element).toBeHidden();
    }

    async isElementVisibleInViewPort(selector) {
        return await this.page.locator(selector).evaluate((el) => {
            const rect = el.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        });
    }

    async checkElementEnabled(selector) {
        return await this.page.isEnabled(selector);
    }

    async checkElementDisabled(selector) {
        return await this.page.isDisabled(selector);
    }

    async isElementAvailable(selector) {
        const element = this.page.locator(selector);
        try {
            await element.waitFor({ state: "visible", timeout: 3000 });
            return true;
        } catch {
            return false;
        }
    }
}