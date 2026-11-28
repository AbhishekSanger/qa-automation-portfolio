package com.qa.portfolio.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {
    private final WebDriver driver;
    private final By heading = By.tagName("h1");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public void open() {
        driver.get("https://example.test/login");
    }

    public boolean isHeadingVisible() {
        return driver.findElement(heading).isDisplayed();
    }
}
