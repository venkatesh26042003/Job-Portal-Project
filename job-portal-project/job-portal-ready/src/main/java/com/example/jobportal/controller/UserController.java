package com.example.jobportal.controller;

import com.example.jobportal.entity.User;
import com.example.jobportal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:50745"})
@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping
    public List<User> all(){ List<User> l = userService.getAll(); l.forEach(u->u.setPassword(null)); return l; }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable Long id){
        User u = userService.getById(id);
        if(u==null) return ResponseEntity.notFound().build();
        u.setPassword(null);
        return ResponseEntity.ok(u);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody User updated){
        User u = userService.update(id, updated);
        if(u==null) return ResponseEntity.notFound().build();
        u.setPassword(null);
        return ResponseEntity.ok(u);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        boolean ok = userService.delete(id);
        if(!ok) return ResponseEntity.notFound().build();
        return ResponseEntity.ok("Deleted");
    }
}
