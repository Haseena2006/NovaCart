package com.novacart.validation;

public class PasswordMatchesValidator {
    public static boolean matches(String password, String confirmPassword) {
        return password != null && password.equals(confirmPassword);
    }
}
