package org.nakamura.MTBase.dto;

import org.jspecify.annotations.Nullable;
import org.springframework.security.core.GrantedAuthority;

public class GrantedAuthorityRoleDto implements GrantedAuthority {

    private String role;

    public void setRole(String role) {
        this.role = role;
    }

    @Override
    public String getAuthority() {
        return role;
    }
}
