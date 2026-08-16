package org.nakamura.MTBase.Model;

import lombok.Getter;
import org.springframework.stereotype.Component;

@Getter
@Component
public class EmailTextConstModel {
    private final String subjectEmail = "[MTBase] Keep riding";

    public String  CodeInEmail (int code) {
        return "Здравствуйте\n" +
                "Мы получили запрос на подтверждение вашей учетной записи в MTBase.\n" +
                "Ваш верификационный код:\n" +
                code + "\n" +
                "Пожалуйста, введите этот код в поле на экране.\n" +
                "Код действителен в течение 15 минут.\n" +
                "Если вы не запрашивали этот код, просто проигнорируйте данное письмо.\n" +
                "С уважением,Команда MTBase";
    }

}
