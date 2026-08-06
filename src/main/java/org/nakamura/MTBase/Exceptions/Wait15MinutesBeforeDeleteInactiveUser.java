package org.nakamura.MTBase.Exceptions;

public class Wait15MinutesBeforeDeleteInactiveUser extends RuntimeException {
    public Wait15MinutesBeforeDeleteInactiveUser(String message) {
        super(message);
    }
}
