package org.nakamura.MTBase.Model;


import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class VerificationDataModel {
    private String email;
    private int code;
}
