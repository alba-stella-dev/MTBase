package org.nakamura.MTBase.Services;

import org.nakamura.MTBase.Enums.Status;
import org.nakamura.MTBase.Model.VerificationDataModel;
import org.nakamura.MTBase.dto.ErrorResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class VerificationService {

    private final String PREFIX = "verification:";
    private final StringRedisTemplate redisTemplate;
    private final UserService userService;

    @Autowired
    public VerificationService(StringRedisTemplate redisTemplate, UserService userService) {
        this.redisTemplate = redisTemplate;
        this.userService = userService;
    }

    public boolean verification (VerificationDataModel verificationData) {
        String email = verificationData.getEmail();
        String code = String.valueOf(verificationData.getCode());
        String key = RegistrationService.PREFIX + email;
        String savedCode = redisTemplate.opsForValue().get(key);

        if (savedCode == null || !savedCode.equals(code)) {
            return false;
        }

        redisTemplate.delete(key);
        userService.updateStatus(email, Status.ACTIVE);
        return true;
    }
}
