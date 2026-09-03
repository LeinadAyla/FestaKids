package com.festakids.domain.model;

import com.google.auto.value.AutoValue;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import java.time.LocalDate;
import java.util.Optional;

@AutoValue
@JsonDeserialize(builder = PedidoFesta.Builder.class)
public abstract class PedidoFesta {
    @JsonProperty("id")
    public abstract String id();
    
    @JsonProperty("tipoTema")
    public abstract String tipoTema();
    
    @JsonProperty("quantidadeConvidados")
    public abstract int quantidadeConvidados();
    
    @JsonProperty("dataReserva")
    public abstract LocalDate dataReserva();
    
    @JsonProperty("observacoes")
    public abstract Optional<String> observacoes();

    public static Builder builder() {
        return new AutoValue_PedidoFesta.Builder();
    }

    @AutoValue.Builder
    public abstract static class Builder {
        @JsonProperty("id")
        public abstract Builder setId(String id);
        
        @JsonProperty("tipoTema")
        public abstract Builder setTipoTema(String tipoTema);
        
        @JsonProperty("quantidadeConvidados")
        public abstract Builder setQuantidadeConvidados(int quantidade);
        
        @JsonProperty("dataReserva")
        public abstract Builder setDataReserva(LocalDate data);
        
        @JsonProperty("observacoes")
        public abstract Builder setObservacoes(String obs);
        
        public abstract PedidoFesta build();
    }
}
