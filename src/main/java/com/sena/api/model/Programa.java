package com.sena.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

@Entity
@Table(name = "programas")
public class Programa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    @Column(nullable = false)
    private String nombre;

    @NotBlank(message = "El código es obligatorio")
    @Column(nullable = false)
    private String codigo;

    @NotBlank(message = "El nivel es obligatorio")
    @Column(nullable = false)
    private String nivel;

    @Positive(message = "La duración debe ser mayor a cero")
    @Column(nullable = false)
    private Integer duracion;

    @Column(nullable = false)
    private Boolean estado = true;

    public Programa() {
    }

    public Programa(String nombre, String codigo, String nivel, Integer duracion, Boolean estado) {
        this.nombre = nombre;
        this.codigo = codigo;
        this.nivel = nivel;
        this.duracion = duracion;
        this.estado = estado != null ? estado : true;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getNivel() {
        return nivel;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    public Integer getDuracion() {
        return duracion;
    }

    public void setDuracion(Integer duracion) {
        this.duracion = duracion;
    }

    public Boolean getEstado() {
        return estado;
    }

    public void setEstado(Boolean estado) {
        this.estado = estado != null ? estado : true;
    }
}
