package com.sena.api.service;

import com.sena.api.model.Aprendiz;
import com.sena.api.repository.AprendizRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AprendizService {

    private final AprendizRepository aprendizRepository;

    public AprendizService(AprendizRepository aprendizRepository) {
        this.aprendizRepository = aprendizRepository;
    }

    public List<Aprendiz> listarTodos() {
        return aprendizRepository.findAll();
    }

    public Optional<Aprendiz> obtenerPorId(Long id) {
        return aprendizRepository.findById(id);
    }

    public List<Aprendiz> buscarPorTexto(String texto) {
        if (texto == null || texto.isBlank()) {
            return aprendizRepository.findAll();
        }
        return aprendizRepository.buscarPorTexto(texto.trim());
    }

    public Aprendiz guardar(Aprendiz aprendiz) {
        return aprendizRepository.save(aprendiz);
    }

    public Optional<Aprendiz> actualizar(Long id, Aprendiz datosNuevos) {
        return aprendizRepository.findById(id).map(aprendizExistente -> {
            aprendizExistente.setDocumento(datosNuevos.getDocumento());
            aprendizExistente.setNombres(datosNuevos.getNombres());
            aprendizExistente.setApellidos(datosNuevos.getApellidos());
            aprendizExistente.setCorreo(datosNuevos.getCorreo());
            aprendizExistente.setTelefono(datosNuevos.getTelefono());
            aprendizExistente.setFechaNacimiento(datosNuevos.getFechaNacimiento());
            aprendizExistente.setCiudad(datosNuevos.getCiudad());
            aprendizExistente.setEstado(datosNuevos.getEstado());
            return aprendizRepository.save(aprendizExistente);
        });
    }

    public boolean eliminar(Long id) {
        if (aprendizRepository.existsById(id)) {
            aprendizRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
