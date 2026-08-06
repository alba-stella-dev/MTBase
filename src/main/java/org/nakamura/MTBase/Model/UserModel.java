package org.nakamura.MTBase.Model;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
public class UserModel {
    private String name;
    private String email;
    private String password;
}
