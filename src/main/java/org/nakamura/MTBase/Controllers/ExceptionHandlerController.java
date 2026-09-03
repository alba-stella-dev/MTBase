package org.nakamura.MTBase.Controllers;

import org.nakamura.MTBase.Exceptions.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class ExceptionHandlerController {

    @ExceptionHandler(TheUserAlreadyExists.class)
    public ResponseEntity<?> theUserAlreadyExistsHandle (TheUserAlreadyExists error) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body("This user already exists");
    }

    @ExceptionHandler(Wait15MinutesBeforeDeleteInactiveUser.class)
    public ResponseEntity<?> wait15MinutesHandle (Wait15MinutesBeforeDeleteInactiveUser error) {
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body("Please repeat the request in 15 minutes.");
    }

    @ExceptionHandler(TokenExpired.class)
    public ResponseEntity<?> tokenExpired (TokenExpired error) {
        return ResponseEntity.status(HttpStatus.REQUEST_TIMEOUT).body("Token expired");
    }

    @ExceptionHandler(TokenIsNotValid.class)
    public ResponseEntity<?> tokenIsNotValid (TokenIsNotValid error) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Token is not valid");
    }

    @ExceptionHandler(ServerErrors.class)
    public ResponseEntity<?> serverErrors (ServerErrors error) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Server errors.");
    }

    @ExceptionHandler(IncorrectData.class)
    public ResponseEntity<?> incorrectData (IncorrectData error) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Incorrect data");
    }
}