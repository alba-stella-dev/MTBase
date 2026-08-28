package org.nakamura.MTBase.Filters;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.nakamura.MTBase.Entities.UserEntity;
import org.nakamura.MTBase.Enums.Roles;
import org.nakamura.MTBase.Exceptions.*;
import org.nakamura.MTBase.Repository.MainRepository;
import org.nakamura.MTBase.Services.JwtService;
import org.nakamura.MTBase.dto.GrantedAuthorityRoleDto;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Optional;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final MainRepository mainRepository;
    private final GrantedAuthorityRoleDto grantedAuthorityRoleDto;

    public JwtFilter(JwtService jwtService,
                     MainRepository mainRepository,
                     GrantedAuthorityRoleDto grantedAuthorityRoleDto) {
        this.jwtService = jwtService;
        this.mainRepository = mainRepository;
        this.grantedAuthorityRoleDto = grantedAuthorityRoleDto;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        //Extract token from cookie
        String token = cookieExtract(request, "accessToken")
                .map(Cookie::getValue)
                .orElse(null);

        if (token == null) {
            throw new ServerErrors("server errors");
        }
        if (jwtService.isValidToken(token)) {
            ArrayList<GrantedAuthorityRoleDto> authorityRoleList =
                    new ArrayList<>();

            Claims claims = jwtService.extractClaimPayload(token);
            if (claims != null) {
                String id = claims.getId();
                UserEntity user = mainRepository.getById(Long.parseLong(id));

                Roles role = user.getRole();
                grantedAuthorityRoleDto.setRole(role.toString());
                authorityRoleList.add(grantedAuthorityRoleDto);

                UsernamePasswordAuthenticationToken auth =
                        new UsernamePasswordAuthenticationToken(
                                user,
                                null,
                                authorityRoleList
                        );
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }
        filterChain.doFilter(request,response);
    }

    private Optional<Cookie> cookieExtract (HttpServletRequest request, String name) {
        Cookie[] cookie = request.getCookies();
        if (cookie != null) {
            for (Cookie oneCookie : cookie) {
                if (oneCookie.getName().equals(name)) {
                    return Optional.of(oneCookie);
                }
            }
        }
        return null;
    }


}
