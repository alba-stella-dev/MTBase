package org.nakamura.MTBase.Services;

import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.nakamura.MTBase.Entities.UserEntity;
import org.nakamura.MTBase.Enums.Status;
import org.nakamura.MTBase.Repository.MainRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final MainRepository repository;


    public UserService(MainRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public void updateStatus (String email, Status status) {
        UserEntity user = repository.findByEmail(email).orElseThrow(()->new EntityNotFoundException("user not found"));
        user.setStatus(status);
    }
}
