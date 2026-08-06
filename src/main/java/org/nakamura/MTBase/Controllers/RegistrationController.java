package org.nakamura.MTBase.Controllers;

import org.nakamura.MTBase.Model.UserModel;
import org.nakamura.MTBase.Model.VerificationDataModel;
import org.nakamura.MTBase.Services.CreatorJwtService;
import org.nakamura.MTBase.Services.RegistrationService;
import org.nakamura.MTBase.Services.VerificationService;
import org.nakamura.MTBase.dto.UserDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
//@CrossOrigin(origins = "*")
public class RegistrationController {

    private final RegistrationService registrationService;
    private final VerificationService verificationService;
    private final CreatorJwtService creatorJwtService;

    @Autowired
    public RegistrationController(RegistrationService registrationService,
                                  VerificationService verificationService,
                                  CreatorJwtService creatorJwtService)
    {
        this.registrationService = registrationService;
        this.verificationService = verificationService;
        this.creatorJwtService = creatorJwtService;
    }

    @PostMapping("/RegUsers")
    public ResponseEntity<?> getUsersData(@RequestBody UserModel userData) {
        UserDto user = registrationService.processRegistration(userData);
        if (user.getId() == null || user.getEmail() == null || user.getRole() == null) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Server Error");
        }
        String token = creatorJwtService.createAccessToken(user.getId(), user.getRole());
        ResponseCookie cookie = ResponseCookie.from("acces_token", token)
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(Duration.ofMinutes(15))
                .sameSite("Strict")
                .build();
        System.out.println(token);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(user);
    }

    @PostMapping("/RegUsers/verificationCode")
    public ResponseEntity<?> getVerificationCode(@RequestBody VerificationDataModel data) {
        if (verificationService.verification(data)) {
            return ResponseEntity.ok("This user is verified");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired verification code");
        }
    }
}