package org.nakamura.MTBase.Controllers;

import org.nakamura.MTBase.Model.LoginModel;
import org.nakamura.MTBase.Services.JwtService;
import org.nakamura.MTBase.Services.LoginService;
import org.nakamura.MTBase.dto.UserDto;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.time.Duration;

@RestController
public class LoginController {
    private final LoginService loginService;
    private final JwtService jwtService;

    public LoginController(LoginService loginService, JwtService jwtService) {
        this.loginService = loginService;
        this.jwtService = jwtService;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login (@RequestBody LoginModel loginData) {
        UserDto user = loginService.loginUser(loginData);

        System.out.println(loginData);

        String accessToken = jwtService.createAccessToken(user.getId(), user.getRole());
        String refreshToken = jwtService.createRefreshToken(user.getId(), user.getRole());

        ResponseCookie cookieAccess = tokenForCookie(Duration.ofMinutes(15), accessToken, "accessToken");
        ResponseCookie cookieRefresh = tokenForCookie(Duration.ofDays(1), refreshToken, "refreshToken");

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookieAccess.toString(), cookieRefresh.toString())
                .body(user);
    }

    private ResponseCookie tokenForCookie (Duration duration, String token, String name) {
        return ResponseCookie.from(name, token)
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(duration)
                .sameSite("Strict")
                .build();
    }
}
// DONE.