package org.nakamura.MTBase.Exceptions;

public class TheUserAlreadyExists extends RuntimeException{
    public TheUserAlreadyExists(String message) {
        super(message);
    }
}
