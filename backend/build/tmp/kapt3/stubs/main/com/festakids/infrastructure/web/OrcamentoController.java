package com.festakids.infrastructure.web;

@org.springframework.web.bind.annotation.RestController()
@org.springframework.web.bind.annotation.RequestMapping(value = {"/api/orcamentos"})
@org.springframework.web.bind.annotation.CrossOrigin(origins = {"http://localhost:5173"})
@kotlin.Metadata(mv = {1, 9, 0}, k = 1, xi = 48, d1 = {"\u0000\u0018\n\u0002\u0018\u0002\n\u0002\u0010\u0000\n\u0000\n\u0002\u0018\u0002\n\u0002\b\u0002\n\u0002\u0018\u0002\n\u0000\b\u0017\u0018\u00002\u00020\u0001B\r\u0012\u0006\u0010\u0002\u001a\u00020\u0003\u00a2\u0006\u0002\u0010\u0004J\b\u0010\u0005\u001a\u00020\u0006H\u0017R\u000e\u0010\u0002\u001a\u00020\u0003X\u0092\u0004\u00a2\u0006\u0002\n\u0000\u00a8\u0006\u0007"}, d2 = {"Lcom/festakids/infrastructure/web/OrcamentoController;", "", "orcamentoService", "Lcom/festakids/application/OrcamentoService;", "(Lcom/festakids/application/OrcamentoService;)V", "getExemplo", "Lcom/festakids/domain/model/PedidoFesta;", "festakids-backend"})
public class OrcamentoController {
    @org.jetbrains.annotations.NotNull()
    private final com.festakids.application.OrcamentoService orcamentoService = null;
    
    public OrcamentoController(@org.jetbrains.annotations.NotNull()
    com.festakids.application.OrcamentoService orcamentoService) {
        super();
    }
    
    @org.springframework.web.bind.annotation.GetMapping(value = {"/exemplo"})
    @org.jetbrains.annotations.NotNull()
    public com.festakids.domain.model.PedidoFesta getExemplo() {
        return null;
    }
}