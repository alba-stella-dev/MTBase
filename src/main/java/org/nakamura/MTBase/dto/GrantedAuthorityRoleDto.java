package org.nakamura.MTBase.dto;

import org.springframework.security.core.GrantedAuthority;


public class GrantedAuthorityRoleDto implements GrantedAuthority {

    private final String role;

    public GrantedAuthorityRoleDto(String role) {
        this.role = role;
    }

    @Override
    public String getAuthority() {
        return role;
    }
}
