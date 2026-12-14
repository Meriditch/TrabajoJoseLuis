package es.da2d1e.eceslc.shop.web.controllers;

import es.da2d1e.eceslc.shop.common.services.TestService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class TestController {
    private final TestService testService;

    public TestController(TestService testService) {
        this.testService = testService;
    }


    @GetMapping("/")
    public String testHome()
    {
        testService.testMessage();
     return "home";
    }
}
