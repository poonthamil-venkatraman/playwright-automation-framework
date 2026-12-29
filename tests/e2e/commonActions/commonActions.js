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
}