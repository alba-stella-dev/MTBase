package org.nakamura.MTBase.Controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UpdateAccessToken {
    @PostMapping("auth/refresh")
    public ResponseEntity<?> updateToken (@CookieValue("refresh_token") String token) {
        return null;
    }
}
