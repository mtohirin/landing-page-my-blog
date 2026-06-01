package com.gentare.my_blog.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.servlet.ModelAndView;

@Controller
public class HomeController {
    @GetMapping("/")
    public ModelAndView dashboard(){
        return new ModelAndView("pages/dashboard/index");
    }
    @GetMapping("/about")
    public ModelAndView about(){
        return new ModelAndView("pages/dashboard/about");
    }
}
