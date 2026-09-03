package org.nakamura.MTBase.Services;

import lombok.RequiredArgsConstructor;
import org.nakamura.MTBase.Entities.UserEntity;
import org.nakamura.MTBase.Exceptions.ServerErrors;
import org.nakamura.MTBase.Exceptions.IncorrectData;
import org.nakamura.MTBase.Model.LoginModel;
import org.nakamura.MTBase.Repository.MainRepository;
import org.nakamura.MTBase.dto.UserDto;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoginService {

    private final MainRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UserDto loginUser (LoginModel data) {
        String UserEmail = data.getEmail();
        String UserPassword = data.getPassword();

        if (UserEmail == null || UserPassword == null) {
            throw new ServerErrors("ServerError in LoginService");
        }

        UserEntity userByEmail = repository.findByEmail(UserEmail)
                .orElse(null);

        String hashOfPassword = passwordEncoder.encode(UserPassword);

        if (userByEmail != null || userByEmail.getPassword().equals(hashOfPassword)) {
            return UserDto.convertToDto(userByEmail);
        } else {
            throw new IncorrectData("Incorrect data");
        }

        //It's NOT COMPLETE
    }
}
