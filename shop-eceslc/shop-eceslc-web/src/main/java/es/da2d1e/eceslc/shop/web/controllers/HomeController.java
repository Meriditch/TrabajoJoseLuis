package es.da2d1e.eceslc.shop.web.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/libros")
    public String libros() {
        return "libros";
    }

    @GetMapping("/libro")
    public String libro() {
        return "libro";
    }

    @GetMapping("/visita")
    public String visita() {
        return "visita";
    }

    @GetMapping("/eventos")
    public String eventos() {
        return "eventos";
    }

    @GetMapping("/carrito")
    public String carrito() {
        return "carrito";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/registro")
    public String registro() {
        return "registro";
    }

    @GetMapping("/cuenta/perfil")
    public String perfil() {
        return "cuenta/perfil";
    }

    @GetMapping("/cuenta/pedidos")
    public String pedidos() {
        return "cuenta/pedidos";
    }
}