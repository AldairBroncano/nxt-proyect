package com.example.parte3_backend.repository;

import com.example.parte3_backend.model.CaseEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CaseRepository extends JpaRepository<CaseEntity,Long>{


}
