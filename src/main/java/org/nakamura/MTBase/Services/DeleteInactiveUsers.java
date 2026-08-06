package org.nakamura.MTBase.Services;

import jakarta.transaction.Transactional;
import org.nakamura.MTBase.Repository.MainRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class DeleteInactiveUsers {

    private final MainRepository repository;

    public DeleteInactiveUsers(MainRepository repository) {
        this.repository = repository;
    }

    @Transactional
    @Scheduled(fixedRate = 900000)
    public void cleanDatabase () {
        System.out.println("Clean database");
        repository.deleteAllUsersWithStatusInactiveAndCreatedAtMoreThan15MinutesAgo();
        System.out.println("clean is done");
    }
}
