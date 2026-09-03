package com.festakids.infrastructure.web

import com.festakids.application.OrcamentoService
import com.festakids.domain.model.PedidoFesta
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/orcamentos")
@CrossOrigin(origins = ["http://localhost:5173"])
class OrcamentoController(private val orcamentoService: OrcamentoService) {

    @GetMapping("/exemplo")
    fun getExemplo(): PedidoFesta {
        return orcamentoService.criarPedidoExemplo()
    }
}
