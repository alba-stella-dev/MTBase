package org.nakamura.MTBase.Services;

import org.nakamura.MTBase.Entities.UserEntity;
import org.nakamura.MTBase.Enums.Roles;
import org.nakamura.MTBase.Enums.Status;
import org.nakamura.MTBase.Exceptions.TheUserAlreadyExists;
import org.nakamura.MTBase.Exceptions.Wait15MinutesBeforeDeleteInactiveUser;
import org.nakamura.MTBase.Model.EmailTextConstModel;
import org.nakamura.MTBase.Model.UserModel;
import org.nakamura.MTBase.Repository.MainRepository;
import org.nakamura.MTBase.dto.UserDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.concurrent.ThreadLocalRandom;


@Service
public class RegistrationService {

    public final static String PREFIX = "verification:";
    private final StringRedisTemplate redisTemplate;
    private final PasswordEncoder passwordEncoder;
    private final MailSenderService mailSenderService;
    private final MainRepository repository;
    private final EmailTextConstModel textConst;
    private final Duration TTL = Duration.ofMinutes(10);

    @Autowired
    public RegistrationService (
            PasswordEncoder passwordEncoder,
            MailSenderService mailSenderService,
            MainRepository repository,
            EmailTextConstModel textConst,
            StringRedisTemplate redisTemplate
    )
    {
        this.passwordEncoder = passwordEncoder;
        this.mailSenderService = mailSenderService;
        this.repository = repository;
        this.textConst = textConst;
        this.redisTemplate = redisTemplate;
    }

    @Async
    public UserDto processRegistration (UserModel userData) {

        String name = userData.getName();
        String email = userData.getEmail();
        String password = passwordEncoder.encode(userData.getPassword());

        //create user object for database
        UserEntity user = new UserEntity(name, email, password);

        //check exists user
        if (repository.existsByEmail(email)) {
            UserEntity existUser = repository.findByEmail(email)
                    .orElseThrow();

            if (existUser.getStatus() == Status.ACTIVE) {
                throw new TheUserAlreadyExists("User already exists");
            }

            LocalDateTime expTime = existUser.getCreatedAt().plusMinutes(15);
            if (LocalDateTime.now().isAfter(expTime)) {
                repository.delete(existUser);
            } else {
                throw new Wait15MinutesBeforeDeleteInactiveUser("Less than 15 minutes have passed since the user was created.");
            }
        }

        //save user
        repository.save(user);

        String key = PREFIX + email;
        int code = generatedCode();

        //send mail
        mailSenderService.send(
                email,
                textConst.getSubjectEmail(),
                textConst.CodeInEmail(code)
        );

        redisTemplate.opsForValue().set(key, String.valueOf(code), TTL);

        return UserDto.convertToDto(user);
    }

    private int generatedCode () {
        return ThreadLocalRandom.current().nextInt(100_000, 999_999);
    }


}