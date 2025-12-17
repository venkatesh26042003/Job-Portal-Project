package com.example.jobportal.controller;

import com.example.jobportal.entity.User;
import com.example.jobportal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    @Autowired
    private UserService userService;

    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @GetMapping("/users")
    public List<User> allUsers(){ List<User> l = userService.getAll(); l.forEach(u->u.setPassword(null)); return l; }

    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id){
        boolean ok = userService.delete(id);
        if(!ok) return ResponseEntity.notFound().build();
        return ResponseEntity.ok("Deleted");
    }
}
