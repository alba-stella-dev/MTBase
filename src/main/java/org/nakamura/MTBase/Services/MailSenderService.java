package org.nakamura.MTBase.Services;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MailSenderService {
    private final JavaMailSender mailSender;

    public void send (String to, String subject, String body) {
        Thread thread = new Thread(new Runnable() {
            @Override
            public void run() {
                SimpleMailMessage mailMessage = new SimpleMailMessage();
                mailMessage.setTo(to);
                mailMessage.setSubject(subject);
                mailMessage.setText(body);
                System.out.println("Send email with code to " + to);
                mailSender.send(mailMessage);
            }
        });
        thread.start();
    }
}
