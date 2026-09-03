package com.festakids.domain.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDate;
import java.util.Optional;
import javax.annotation.processing.Generated;

@Generated("com.google.auto.value.processor.AutoValueProcessor")
final class AutoValue_PedidoFesta extends PedidoFesta {

  private final String id;

  private final String tipoTema;

  private final int quantidadeConvidados;

  private final LocalDate dataReserva;

  private final Optional<String> observacoes;

  private AutoValue_PedidoFesta(
      String id,
      String tipoTema,
      int quantidadeConvidados,
      LocalDate dataReserva,
      Optional<String> observacoes) {
    this.id = id;
    this.tipoTema = tipoTema;
    this.quantidadeConvidados = quantidadeConvidados;
    this.dataReserva = dataReserva;
    this.observacoes = observacoes;
  }

  @JsonProperty("id")
  @Override
  public String id() {
    return id;
  }

  @JsonProperty("tipoTema")
  @Override
  public String tipoTema() {
    return tipoTema;
  }

  @JsonProperty("quantidadeConvidados")
  @Override
  public int quantidadeConvidados() {
    return quantidadeConvidados;
  }

  @JsonProperty("dataReserva")
  @Override
  public LocalDate dataReserva() {
    return dataReserva;
  }

  @JsonProperty("observacoes")
  @Override
  public Optional<String> observacoes() {
    return observacoes;
  }

  @Override
  public String toString() {
    return "PedidoFesta{"
        + "id=" + id + ", "
        + "tipoTema=" + tipoTema + ", "
        + "quantidadeConvidados=" + quantidadeConvidados + ", "
        + "dataReserva=" + dataReserva + ", "
        + "observacoes=" + observacoes
        + "}";
  }

  @Override
  public boolean equals(Object o) {
    if (o == this) {
      return true;
    }
    if (o instanceof PedidoFesta) {
      PedidoFesta that = (PedidoFesta) o;
      return this.id.equals(that.id())
          && this.tipoTema.equals(that.tipoTema())
          && this.quantidadeConvidados == that.quantidadeConvidados()
          && this.dataReserva.equals(that.dataReserva())
          && this.observacoes.equals(that.observacoes());
    }
    return false;
  }

  @Override
  public int hashCode() {
    int h$ = 1;
    h$ *= 1000003;
    h$ ^= id.hashCode();
    h$ *= 1000003;
    h$ ^= tipoTema.hashCode();
    h$ *= 1000003;
    h$ ^= quantidadeConvidados;
    h$ *= 1000003;
    h$ ^= dataReserva.hashCode();
    h$ *= 1000003;
    h$ ^= observacoes.hashCode();
    return h$;
  }

  static final class Builder extends PedidoFesta.Builder {
    private String id;
    private String tipoTema;
    private int quantidadeConvidados;
    private LocalDate dataReserva;
    private Optional<String> observacoes = Optional.empty();
    private byte set$0;
    Builder() {
    }
    @Override
    public PedidoFesta.Builder setId(String id) {
      if (id == null) {
        throw new NullPointerException("Null id");
      }
      this.id = id;
      return this;
    }
    @Override
    public PedidoFesta.Builder setTipoTema(String tipoTema) {
      if (tipoTema == null) {
        throw new NullPointerException("Null tipoTema");
      }
      this.tipoTema = tipoTema;
      return this;
    }
    @Override
    public PedidoFesta.Builder setQuantidadeConvidados(int quantidadeConvidados) {
      this.quantidadeConvidados = quantidadeConvidados;
      set$0 |= (byte) 1;
      return this;
    }
    @Override
    public PedidoFesta.Builder setDataReserva(LocalDate dataReserva) {
      if (dataReserva == null) {
        throw new NullPointerException("Null dataReserva");
      }
      this.dataReserva = dataReserva;
      return this;
    }
    @Override
    public PedidoFesta.Builder setObservacoes(String observacoes) {
      this.observacoes = Optional.of(observacoes);
      return this;
    }
    @Override
    public PedidoFesta build() {
      if (set$0 != 1
          || this.id == null
          || this.tipoTema == null
          || this.dataReserva == null) {
        StringBuilder missing = new StringBuilder();
        if (this.id == null) {
          missing.append(" id");
        }
        if (this.tipoTema == null) {
          missing.append(" tipoTema");
        }
        if ((set$0 & 1) == 0) {
          missing.append(" quantidadeConvidados");
        }
        if (this.dataReserva == null) {
          missing.append(" dataReserva");
        }
        throw new IllegalStateException("Missing required properties:" + missing);
      }
      return new AutoValue_PedidoFesta(
          this.id,
          this.tipoTema,
          this.quantidadeConvidados,
          this.dataReserva,
          this.observacoes);
    }
  }

}
