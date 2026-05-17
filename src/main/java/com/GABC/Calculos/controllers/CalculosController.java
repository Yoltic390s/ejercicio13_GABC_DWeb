package com.GABC.Calculos.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class CalculosController {

    @GetMapping("/")
    public String mostrarVista() {
        return "calculos";
    }
}