package es.da2d1e.eceslc.shop.common.services;

import org.springframework.stereotype.Service;

@Service
public class TestServiceImpl implements TestService {


    @Override
    public void testMessage() {
        System.out.println("El mensaje se muestra al arrancar :)");
    }
}
