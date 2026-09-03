package com.festakids.application

import com.festakids.domain.model.PedidoFesta
import org.springframework.stereotype.Service
import java.time.LocalDate

@Service
class OrcamentoService {
    fun criarPedidoExemplo(): PedidoFesta {
        return PedidoFesta.builder()
            .setId("ORD-${System.currentTimeMillis()}")
            .setTipoTema("Festa de Gala do Programador")
            .setQuantidadeConvidados(128)
            .setDataReserva(LocalDate.now().plusMonths(6))
            .setObservacoes("Servir café infinito")
            .build()
    }
}
