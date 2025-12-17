package com.example.jobportal.controller;
import org.springframework.security.core.Authentication;
import com.example.jobportal.entity.User;
import com.example.jobportal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:50745"})
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private UserService userService;
    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User u){
        if(u.getRole()==null || u.getRole().isEmpty()) u.setRole("ROLE_USER");
        User created = userService.register(u);
        if(created==null) return ResponseEntity.status(409).body("User exists or invalid");
        created.setPassword(null);
        return ResponseEntity.ok(created);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req){
        try {
            Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword())
            );
            User u = userService.findByEmail(req.getEmail());
            if(u!=null) u.setPassword(null);
            return ResponseEntity.ok(u);
        } catch (BadCredentialsException ex){
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }

    public static class LoginRequest{ public String email; public String password; public String getEmail(){return email;} public String getPassword(){return password;} public void setEmail(String e){email=e;} public void setPassword(String p){password=p;} }
}
