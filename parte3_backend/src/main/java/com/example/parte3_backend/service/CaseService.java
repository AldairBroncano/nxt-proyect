package com.example.parte3_backend.service;

import com.example.parte3_backend.model.CaseEntity;
import com.example.parte3_backend.repository.CaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Service
public class CaseService {

    @Autowired
    private CaseRepository repo;

    public List<CaseEntity> listAll(){return repo.findAll();}
    public Optional<CaseEntity> get(Long id){return repo.findById(id);}
    public CaseEntity save(CaseEntity c){return repo.save(c);}
    public void delete(Long id){ repo.deleteById(id);}


}
