package org.nakamura.MTBase.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.nakamura.MTBase.Entities.UserEntity;
import org.nakamura.MTBase.Enums.Roles;
import org.nakamura.MTBase.Enums.Status;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class UserDto {

    private Long id;
    private String name;
    private String email;
    private Status status;
    private Roles role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static UserDto convertToDto (UserEntity entity) {
        UserDto userDto = new UserDto();
        userDto.id = entity.getId();
        userDto.name = entity.getName();
        userDto.email = entity.getEmail();
        userDto.status = entity.getStatus();
        userDto.role = entity.getRole();
        userDto.createdAt = entity.getCreatedAt();
        userDto.updatedAt = entity.getUpdatedAt();
        return userDto;
    }
}