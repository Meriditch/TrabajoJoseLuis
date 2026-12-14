package es.da2d1e.eceslc.shop.web;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages =
        { "es.da2d1e.eceslc.shop.web",
                "es.da2d1e.eceslc.shop.common" })
public class WebApp {
    public static void main(String[] args) {
        SpringApplication.run(WebApp.class, args);
    }
}
