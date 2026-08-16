package org.nakamura.MTBase.Services;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.nakamura.MTBase.Enums.Roles;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {
    @Value("${jwt.secret}")
    private String secretKey;
    private SecretKey key;

    @PostConstruct
    private void doInit () {
        key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secretKey));
    }

    public String createAccessToken (long userId, Roles role) {

        long nowMillis = System.currentTimeMillis();
        long expMillis = nowMillis + 900000;

        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim("role", role.name())
                .issuer("StellaServer")
                .issuedAt(new Date(nowMillis))
                .expiration(new Date(expMillis))
                .signWith(key)
                .compact();
    }

    public String createRefreshToken (long userId, Roles role) {
        long nowMillis = System.currentTimeMillis();
        long expMillis = nowMillis + 86400000;

        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim("role", role.name())
                .issuer("StellaServer")
                .issuedAt(new Date(nowMillis))
                .expiration(new Date(expMillis))
                .signWith(key)
                .compact();
    }

    public void updateAccessToken (String refreshToken) {
        Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(refreshToken);

    }
}
