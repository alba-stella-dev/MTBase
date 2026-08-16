package org.nakamura.MTBase.Controllers;

import org.nakamura.MTBase.Exceptions.TheUserAlreadyExists;
import org.nakamura.MTBase.Exceptions.Wait15MinutesBeforeDeleteInactiveUser;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class ExceptionHandlerController {

    @ExceptionHandler(TheUserAlreadyExists.class)
    public ResponseEntity<?> theUserAlreadyExistsHandle (TheUserAlreadyExists error) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body("This user alredy exists");
    }

    @ExceptionHandler(Wait15MinutesBeforeDeleteInactiveUser.class)
    public ResponseEntity<?> wait15MinutesHandle (Wait15MinutesBeforeDeleteInactiveUser error) {
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body("Please repeat the request in 15 minutes.");
    }
}
