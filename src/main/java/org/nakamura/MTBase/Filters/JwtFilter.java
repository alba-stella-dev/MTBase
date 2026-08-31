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

    public JwtFilter(JwtService jwtService,
                     MainRepository mainRepository
    ) {
        this.jwtService = jwtService;
        this.mainRepository = mainRepository;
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

        //Check exists token
        System.out.println("token: " + token);

        if (token == null) {
            filterChain.doFilter(request,response);
            return;
        } else {
            try {
                if (jwtService.isValidToken(token)) {
                    ArrayList<GrantedAuthorityRoleDto> authorityRoleList =
                            new ArrayList<>();

                    Claims claims = jwtService.extractClaimPayload(token);
                    if (claims != null) {
                        String id = claims.getSubject();
                        UserEntity user = mainRepository.findById(Long.parseLong(id))
                                .orElse(null);
                        if (user == null) {
                            filterChain.doFilter(request, response);
                            return;
                        }
                        Roles role = user.getRole();

                        GrantedAuthorityRoleDto grantedAuthorityRoleDto =
                                new GrantedAuthorityRoleDto(role.toString());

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
            } catch (TokenIsNotValid e) {
                System.out.println("token is not valid");
            } catch (TokenExpired e) {
                System.out.println("Token Expired");
            } catch (NumberFormatException e) {
                System.out.println("Number Format Exception");
            }
            filterChain.doFilter(request, response);
        }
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
        return Optional.empty();
    }


}
